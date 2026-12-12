import nodemailer from "nodemailer";

export type FormFieldEntry = {
  label: string;
  value: string;
};

export type FormNotificationPayload = {
  formName: string;
  fields: FormFieldEntry[];
  replyTo?: string;
  submittedAt: Date;
};

export type EmailProviderStatus = {
  configured: boolean;
  provider: "resend" | "smtp" | "none";
  recipient: string;
};

const DEFAULT_RECIPIENT = "official.webigraph@gmail.com";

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

function buildTextBody(payload: FormNotificationPayload, formattedTime: string): string {
  const lines = [
    `NEW WEBSITE FORM SUBMISSION`,
    `========================================`,
    `Form Name:    ${payload.formName}`,
    `Submitted At: ${formattedTime}`,
    `----------------------------------------`,
    "",
    ...payload.fields.map((f) => `${f.label}:\n${f.value || "Not provided"}\n`),
    `========================================`,
    `Sent automatically from webigraph.com`,
  ];
  return lines.join("\n");
}

function buildHtmlBody(payload: FormNotificationPayload, formattedTime: string): string {
  const rows = payload.fields
    .map(
      (f) => `
        <tr>
          <td style="padding:12px 16px;border-bottom:1px solid #E2E8F0;width:180px;vertical-align:top;font-family:Arial,sans-serif;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#1F5885;background:#F8FAFC;">
            ${escapeHtml(f.label)}
          </td>
          <td style="padding:12px 16px;border-bottom:1px solid #E2E8F0;vertical-align:top;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#040E23;white-space:pre-wrap;">
            ${escapeHtml(f.value || "Not provided")}
          </td>
        </tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#F1F5F9;font-family:Arial,sans-serif;color:#273856;">
    <div style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;">
      <div style="background:#032241;padding:24px 28px;border-bottom:3px solid #67ABDA;">
        <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#67ABDA;">
          Webigraph Notification
        </p>
        <h1 style="margin:0;font-size:20px;font-weight:700;color:#FFFFFF;">
          ${escapeHtml(payload.formName)}
        </h1>
      </div>

      <div style="padding:20px 28px;border-bottom:1px solid #E2E8F0;background:#F8FAFC;font-size:13px;color:#273856;">
        <strong>Submitted:</strong> ${escapeHtml(formattedTime)}
      </div>

      <table style="width:100%;border-collapse:collapse;">
        <tbody>
          ${rows}
        </tbody>
      </table>

      <div style="padding:18px 28px;font-size:12px;color:#64748B;background:#FFFFFF;">
        Sent automatically from <strong>webigraph.com</strong>.${
          payload.replyTo
            ? ` Reply directly to this email to respond to <strong>${escapeHtml(payload.replyTo)}</strong>.`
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
  // Gmail App Passwords are often copied with spaces (e.g. "abcd efgh ijkl mnop")
  const pass = host.includes("gmail.com") ? rawPass.replace(/\s+/g, "") : rawPass;
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;

  return { user, pass, host, port, secure };
}

/**
 * Returns non-sensitive configuration status for diagnostics.
 * Never exposes API keys, passwords, or usernames.
 */
export function getEmailProviderStatus(): EmailProviderStatus {
  const recipient = process.env.FORM_RECIPIENT_EMAIL?.trim() || DEFAULT_RECIPIENT;
  if (process.env.RESEND_API_KEY?.trim()) {
    return { configured: true, provider: "resend", recipient };
  }
  const smtp = resolveSmtpCredentials();
  if (smtp.user && smtp.pass) {
    return { configured: true, provider: "smtp", recipient };
  }
  return { configured: false, provider: "none", recipient };
}

/**
 * Sends a formatted form notification email to official.webigraph@gmail.com
 * (or FORM_RECIPIENT_EMAIL if overridden in environment variables).
 *
 * Supports two server-side providers:
 * 1. Resend (when RESEND_API_KEY is set)
 * 2. SMTP / Gmail via Nodemailer (when SMTP_USER/EMAIL_USER and SMTP_PASS/EMAIL_PASS are set)
 */
export async function sendFormNotificationEmail(payload: FormNotificationPayload): Promise<void> {
  const recipient = process.env.FORM_RECIPIENT_EMAIL?.trim() || DEFAULT_RECIPIENT;
  const formattedTime = formatTimestamp(payload.submittedAt);
  const subject = `[Webigraph] ${payload.formName}`;
  const text = buildTextBody(payload, formattedTime);
  const html = buildHtmlBody(payload, formattedTime);

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const from = process.env.EMAIL_FROM?.trim() || "Webigraph Forms <onboarding@resend.dev>";
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        subject,
        html,
        text,
        ...(payload.replyTo ? { reply_to: payload.replyTo } : {}),
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "Unknown provider error");
      console.error("Resend email delivery failed:", response.status, errorText);
      throw new EmailDeliveryError("Email provider rejected the message.");
    }
    return;
  }

  const smtp = resolveSmtpCredentials();
  if (smtp.user && smtp.pass) {
    const from = process.env.EMAIL_FROM?.trim() || `"Webigraph Forms" <${smtp.user}>`;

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
      await transporter.sendMail({
        from,
        to: recipient,
        subject,
        text,
        html,
        ...(payload.replyTo ? { replyTo: payload.replyTo } : {}),
      });
    } catch (err) {
      console.error("SMTP email delivery failed:", err);
      throw new EmailDeliveryError("SMTP server failed to deliver the message.");
    }
    return;
  }

  throw new EmailConfigError(
    "Email delivery is not configured. Set RESEND_API_KEY or SMTP_USER and SMTP_PASS in your server environment variables."
  );
}
