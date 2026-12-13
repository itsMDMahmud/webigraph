import nodemailer from "nodemailer";
import { Resend } from "resend";

export type FormFieldEntry = {
  label: string;
  value: string;
};

export type FormNotificationPayload = {
  formName: string;
  fields: FormFieldEntry[];
  replyTo?: string;
  submittedAt: Date;
  idempotencyKey?: string;
};

export type EmailProviderStatus = {
  configured: boolean;
  provider: "resend" | "smtp" | "none";
  recipient: string;
  sender: string;
};

export type EmailSendResult = {
  provider: "resend" | "smtp";
  messageId?: string;
};

const DEFAULT_RECIPIENT = "official.webigraph@gmail.com";
const DEFAULT_SENDER_EMAIL = "hello@webigraph.com";

function stripWrappingQuotes(value: string): string {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1).trim();
  }
  return value;
}

export function resolveRecipientEmail(): string {
  const raw = process.env.FORM_RECIPIENT_EMAIL?.trim();
  return raw ? stripWrappingQuotes(raw) : DEFAULT_RECIPIENT;
}

export function resolveSenderHeader(fallbackEmail = DEFAULT_SENDER_EMAIL): string {
  const raw =
    process.env.FORM_SENDER_EMAIL?.trim() ||
    process.env.EMAIL_FROM?.trim() ||
    fallbackEmail;
  const cleaned = stripWrappingQuotes(raw);
  if (cleaned.includes("<") && cleaned.includes(">")) {
    return cleaned;
  }
  return `Webigraph <${cleaned}>`;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatTimestamp(date: Date): string {
  return `${date.toLocaleString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "UTC",
  })} UTC`;
}

function findFieldValue(fields: FormFieldEntry[], matchers: RegExp[]): string {
  for (const matcher of matchers) {
    const hit = fields.find((f) => matcher.test(f.label) && f.value && f.value !== "Not provided");
    if (hit) return hit.value;
  }
  return "";
}

function buildEmailSubject(payload: FormNotificationPayload): string {
  const visitorName = findFieldValue(payload.fields, [/^full\s*name$/i, /^name$/i]);
  const customSubject = findFieldValue(payload.fields, [/^subject$/i, /^topic$/i]);

  if (customSubject && visitorName) {
    return `[Webigraph] ${customSubject} — ${visitorName}`;
  }
  if (customSubject) {
    return `[Webigraph] ${customSubject}`;
  }
  if (visitorName) {
    return `[Webigraph] ${payload.formName} — ${visitorName}`;
  }
  return `[Webigraph] ${payload.formName}`;
}

function buildTextBody(payload: FormNotificationPayload, formattedTime: string): string {
  const lines = [
    `NEW WEBIGRAPH FORM SUBMISSION`,
    `========================================`,
    `Form Name:    ${payload.formName}`,
    `Submitted At: ${formattedTime}`,
    ...(payload.replyTo ? [`Reply-To:     ${payload.replyTo}`] : []),
    `----------------------------------------`,
    "",
    ...payload.fields.map((f) => `${f.label}:\n${f.value || "Not provided"}\n`),
    `========================================`,
    `Sent automatically from webigraph.com`,
  ];
  return lines.join("\n");
}

function buildHtmlBody(
  payload: FormNotificationPayload,
  formattedTime: string,
  subject: string
): string {
  const visitorName = findFieldValue(payload.fields, [/^full\s*name$/i, /^name$/i]);

  const rows = payload.fields
    .map(
      (f) => `
        <tr>
          <td style="padding:14px 18px;border-bottom:1px solid #E2E8F0;width:190px;vertical-align:top;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;color:#475569;background:#F8FAFC;">
            ${escapeHtml(f.label)}
          </td>
          <td style="padding:14px 18px;border-bottom:1px solid #E2E8F0;vertical-align:top;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;font-size:14px;line-height:1.65;color:#0F172A;white-space:pre-wrap;word-break:break-word;">
            ${escapeHtml(f.value || "Not provided")}
          </td>
        </tr>`
    )
    .join("");

  const replyMailto = payload.replyTo
    ? `mailto:${encodeURIComponent(payload.replyTo)}?subject=${encodeURIComponent(`Re: ${subject}`)}`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charSet="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:28px 16px;background:#070B14;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#0F172A;">
    <div style="max-width:640px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #1E293B;">
      <div style="background:linear-gradient(135deg,#070B14 0%,#0D2440 100%);padding:26px 28px;border-bottom:3px solid #8B5CF6;">
        <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#B794F6;">
          Webigraph Lead Notification
        </p>
        <h1 style="margin:0;font-size:21px;font-weight:700;line-height:1.3;color:#F4F2FF;">
          ${escapeHtml(payload.formName)}
        </h1>
      </div>

      <div style="padding:16px 28px;border-bottom:1px solid #E2E8F0;background:#F8FAFC;font-size:13px;color:#334155;">
        <div><strong>Submitted:</strong> ${escapeHtml(formattedTime)}</div>
        ${
          payload.replyTo
            ? `<div style="margin-top:4px;"><strong>Reply-To:</strong> <a href="mailto:${escapeHtml(payload.replyTo)}" style="color:#6D28D9;text-decoration:none;font-weight:600;">${escapeHtml(payload.replyTo)}</a></div>`
            : ""
        }
      </div>

      <table role="presentation" style="width:100%;border-collapse:collapse;">
        <tbody>
          ${rows}
        </tbody>
      </table>

      ${
        replyMailto
          ? `<div style="padding:22px 28px 10px;background:#FFFFFF;">
              <a href="${replyMailto}" style="display:inline-block;padding:11px 22px;background:#8B5CF6;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;border-radius:999px;">
                Reply to ${escapeHtml(visitorName || payload.replyTo || "Visitor")}
              </a>
            </div>`
          : ""
      }

      <div style="padding:18px 28px 24px;font-size:12px;line-height:1.6;color:#64748B;background:#FFFFFF;">
        Sent automatically via Resend from <strong>webigraph.com</strong>.${
          payload.replyTo
            ? ` Hit <strong>Reply</strong> in your email client to respond directly to <strong>${escapeHtml(payload.replyTo)}</strong>.`
            : ""
        }
      </div>
    </div>
  </body>
</html>`;
}

export class EmailConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailConfigError";
  }
}

export class EmailDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailDeliveryError";
  }
}

function resolveSmtpCredentials() {
  const user =
    process.env.SMTP_USER?.trim() ||
    process.env.EMAIL_USER?.trim() ||
    process.env.GMAIL_USER?.trim() ||
    "";
  const rawPass =
    process.env.SMTP_PASS?.trim() ||
    process.env.EMAIL_PASS?.trim() ||
    process.env.GMAIL_APP_PASSWORD?.trim() ||
    "";
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const pass = host.includes("gmail.com") ? rawPass.replace(/\s+/g, "") : rawPass;
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;

  return { user, pass, host, port, secure };
}

/**
 * Returns non-sensitive configuration status for diagnostics.
 * Never exposes API keys, passwords, or secret tokens.
 */
export function getEmailProviderStatus(): EmailProviderStatus {
  const recipient = resolveRecipientEmail();
  const sender = resolveSenderHeader();

  if (process.env.RESEND_API_KEY?.trim()) {
    return { configured: true, provider: "resend", recipient, sender };
  }
  const smtp = resolveSmtpCredentials();
  if (smtp.user && smtp.pass) {
    return {
      configured: true,
      provider: "smtp",
      recipient,
      sender: resolveSenderHeader(smtp.user),
    };
  }
  return { configured: false, provider: "none", recipient, sender };
}

/**
 * Sends a formatted form notification email to official.webigraph@gmail.com
 * from hello@webigraph.com using the official Resend SDK (with SMTP fallback).
 */
export async function sendFormNotificationEmail(
  payload: FormNotificationPayload
): Promise<EmailSendResult> {
  const recipient = resolveRecipientEmail();
  const formattedTime = formatTimestamp(payload.submittedAt);
  const subject = buildEmailSubject(payload);
  const text = buildTextBody(payload, formattedTime);
  const html = buildHtmlBody(payload, formattedTime, subject);

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const resend = new Resend(stripWrappingQuotes(resendApiKey));
    const from = resolveSenderHeader(DEFAULT_SENDER_EMAIL);

    const { data, error } = await resend.emails.send(
      {
        from,
        to: [recipient],
        subject,
        html,
        text,
        ...(payload.replyTo ? { replyTo: payload.replyTo } : {}),
      },
      payload.idempotencyKey ? { idempotencyKey: payload.idempotencyKey } : undefined
    );

    if (error || !data?.id) {
      console.error("Resend SDK delivery error:", error);
      throw new EmailDeliveryError(
        error?.message || "Resend rejected the email delivery request."
      );
    }

    return { provider: "resend", messageId: data.id };
  }

  const smtp = resolveSmtpCredentials();
  if (smtp.user && smtp.pass) {
    const from = resolveSenderHeader(smtp.user);

    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.secure,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
      auth: {
        user: smtp.user,
        pass: smtp.pass,
      },
    });

    try {
      const info = await transporter.sendMail({
        from,
        to: recipient,
        subject,
        text,
        html,
        ...(payload.replyTo ? { replyTo: payload.replyTo } : {}),
      });
      return { provider: "smtp", messageId: info.messageId };
    } catch (err) {
      console.error("SMTP email delivery failed:", err);
      throw new EmailDeliveryError("SMTP server failed to deliver the message.");
    }
  }

  throw new EmailConfigError(
    "Email delivery is not configured. Set RESEND_API_KEY, FORM_SENDER_EMAIL, and FORM_RECIPIENT_EMAIL in your server environment variables."
  );
}
