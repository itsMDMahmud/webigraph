import crypto from "crypto";
import { NextResponse } from "next/server";
import {
  EmailConfigError,
  EmailDeliveryError,
  getEmailProviderStatus,
  sendFormNotificationEmail,
  type FormFieldEntry,
} from "../../../../lib/email";

export const runtime = "nodejs";

/** Safe, secret-free health check to verify email provider configuration in production. */
export async function GET() {
  const status = getEmailProviderStatus();
  return NextResponse.json(status, { status: status.configured ? 200 : 503 });
}

type FormSubmitRequest = {
  formName?: unknown;
  replyTo?: unknown;
  fields?: unknown;
  honeypot?: unknown;
  idempotencyKey?: unknown;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// In-memory duplicate & burst-rate guards (per server instance)
const DEDUP_TTL_MS = 60_000;
const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 6;

const recentFingerprints = new Map<string, number>();
const ipRequests = new Map<string, number[]>();

function pruneMaps(now: number) {
  for (const [key, expiresAt] of recentFingerprints.entries()) {
    if (expiresAt <= now) recentFingerprints.delete(key);
  }
  for (const [ip, timestamps] of ipRequests.entries()) {
    const active = timestamps.filter((t) => now - t < RATE_WINDOW_MS);
    if (active.length === 0) ipRequests.delete(ip);
    else ipRequests.set(ip, active);
  }
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function sanitizeField(value: unknown, maxLen = 5000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  const now = Date.now();
  pruneMaps(now);

  // Per-IP burst rate limiting
  const clientIp = getClientIp(request);
  const history = ipRequests.get(clientIp) ?? [];
  if (history.length >= MAX_REQUESTS_PER_WINDOW) {
    return NextResponse.json(
      {
        success: false,
        error: "Too many submissions in a short time. Please wait a minute and try again.",
      },
      { status: 429 }
    );
  }

  let body: FormSubmitRequest;
  try {
    body = (await request.json()) as FormSubmitRequest;
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot trap for automated spam bots
  const honeypot = sanitizeField(body.honeypot, 200);
  if (honeypot.length > 0) {
    return NextResponse.json(
      { success: false, error: "Submission rejected." },
      { status: 400 }
    );
  }

  const formName = sanitizeField(body.formName, 120) || "Website Form";
  const replyTo = sanitizeField(body.replyTo, 254);
  const clientIdempotencyKey = sanitizeField(body.idempotencyKey, 128);

  if (replyTo && !EMAIL_RE.test(replyTo)) {
    return NextResponse.json(
      { success: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (!Array.isArray(body.fields) || body.fields.length === 0) {
    return NextResponse.json(
      { success: false, error: "Form submission contains no fields." },
      { status: 400 }
    );
  }

  const fields: FormFieldEntry[] = [];
  for (const item of body.fields.slice(0, 25)) {
    if (!item || typeof item !== "object") continue;
    const raw = item as { label?: unknown; value?: unknown };
    const label = sanitizeField(raw.label, 100);
    const value = sanitizeField(raw.value, 5000);
    if (label) {
      fields.push({ label, value });
    }
  }

  if (fields.length === 0) {
    return NextResponse.json(
      { success: false, error: "Form submission contains no valid fields." },
      { status: 400 }
    );
  }

  // Validate common required fields if present in the payload
  const emailField = fields.find((f) => /email/i.test(f.label));
  if (emailField && (!emailField.value || !EMAIL_RE.test(emailField.value))) {
    return NextResponse.json(
      { success: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const nameField = fields.find((f) => /^(full\s*)?name$/i.test(f.label));
  if (nameField && !nameField.value) {
    return NextResponse.json(
      { success: false, error: "Please enter your name." },
      { status: 400 }
    );
  }

  const hasContent = fields.some((f) => f.value.length > 0 && f.value !== "Not provided");
  if (!hasContent) {
    return NextResponse.json(
      { success: false, error: "Please fill out the required fields before submitting." },
      { status: 400 }
    );
  }

  // Compute deterministic content fingerprint to block accidental double-submits
  const fingerprint = crypto
    .createHash("sha256")
    .update(JSON.stringify({ formName, replyTo: replyTo.toLowerCase(), fields }))
    .digest("hex");

  if (recentFingerprints.has(fingerprint)) {
    return NextResponse.json(
      {
        success: false,
        error: "This exact message was just submitted. Please wait a moment before sending again.",
      },
      { status: 409 }
    );
  }

  // Reserve fingerprint while in-flight; remove on failure so legitimate retries work
  recentFingerprints.set(fingerprint, now + DEDUP_TTL_MS);
  ipRequests.set(clientIp, [...history, now]);

  const submittedAt = new Date();
  const effectiveReplyTo = replyTo || (emailField?.value && EMAIL_RE.test(emailField.value) ? emailField.value : undefined);
  const idempotencyKey = clientIdempotencyKey || `webigraph-${fingerprint.slice(0, 32)}`;

  try {
    const result = await sendFormNotificationEmail({
      formName,
      fields,
      replyTo: effectiveReplyTo,
      submittedAt,
      idempotencyKey,
    });

    return NextResponse.json(
      {
        success: true,
        provider: result.provider,
        messageId: result.messageId,
        submittedAt: submittedAt.toISOString(),
      },
      { status: 200 }
    );
  } catch (err) {
    // Release duplicate lock on failure so the visitor can immediately retry
    recentFingerprints.delete(fingerprint);

    if (err instanceof EmailConfigError) {
      console.error(err.message);
      return NextResponse.json(
        {
          success: false,
          error:
            "Email notifications are not yet configured on the server. Please contact us directly by email.",
        },
        { status: 503 }
      );
    }

    if (err instanceof EmailDeliveryError) {
      return NextResponse.json(
        {
          success: false,
          error:
            "We could not deliver your message right now. Please try again in a moment or email us directly.",
        },
        { status: 502 }
      );
    }

    console.error("Unexpected form submission error:", err);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while sending your message. Please try again.",
      },
      { status: 500 }
    );
  }
}
