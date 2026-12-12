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
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeField(value: unknown, maxLen = 5000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  let body: FormSubmitRequest;
  try {
    body = (await request.json()) as FormSubmitRequest;
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const formName = sanitizeField(body.formName, 120) || "Website Form";
  const replyTo = sanitizeField(body.replyTo, 254);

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

  // Ensure at least one field has non-empty content
  const hasContent = fields.some((f) => f.value.length > 0);
  if (!hasContent) {
    return NextResponse.json(
      { success: false, error: "Please fill out the required fields before submitting." },
      { status: 400 }
    );
  }

  const submittedAt = new Date();

  try {
    await sendFormNotificationEmail({
      formName,
      fields,
      replyTo: replyTo || undefined,
      submittedAt,
    });

    return NextResponse.json(
      {
        success: true,
        submittedAt: submittedAt.toISOString(),
      },
      { status: 200 }
    );
  } catch (err) {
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

