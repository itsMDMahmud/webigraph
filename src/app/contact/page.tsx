"use client";

import React, { useRef, useState } from "react";
import { Icon, ArrowRight } from "../../components/Icon";
import { EmailLink } from "../../components/EmailLink";
import { CONTACT_INFO, SOCIALS } from "../../data/site";

const FIELDS = [
  { id: "name", label: "Full Name", type: "text", placeholder: "Your name", autoComplete: "name", required: true },
  { id: "email", label: "Email Address", type: "email", placeholder: "your@company.com", autoComplete: "email", required: true },
  { id: "company", label: "Company (optional)", type: "text", placeholder: "Company name", autoComplete: "organization", required: false },
  { id: "budget", label: "Project Budget", type: "text", placeholder: "e.g. $5,000–$10,000", autoComplete: "off", required: false },
];

type FormState = Record<string, string>;
type FormErrors = Partial<Record<string, string>>;
type Status = "idle" | "submitting" | "sent" | "error";

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Please enter your name.";
  if (!form.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!form.message.trim()) errors.message = "Please tell us about your project.";
  else if (form.message.trim().length < 10)
    errors.message = "Please add a few more details (at least 10 characters).";
  return errors;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    budget: "",
    message: "",
    honeypot: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const inFlightRef = useRef(false);
  const submitting = status === "submitting";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: undefined }));
    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current || status === "sent") return;

    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    inFlightRef.current = true;
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/forms/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          formName: "Contact / Project Inquiry Form",
          replyTo: form.email.trim(),
          honeypot: form.honeypot,
          fields: [
            { label: "Full Name", value: form.name.trim() },
            { label: "Email Address", value: form.email.trim() },
            { label: "Company", value: form.company.trim() || "Not provided" },
            { label: "Project Budget", value: form.budget.trim() || "Not provided" },
            { label: "Project Details", value: form.message.trim() },
          ],
        }),
      });

      const data = (await res.json().catch(() => null)) as
        | { success?: boolean; messageId?: string; error?: string }
        | null;

      if (res.ok && data?.success && data?.messageId) {
        setStatus("sent");
        return;
      }

      setErrorMessage(
        data?.error ||
          "We could not deliver your message right now. Please try again or email us directly."
      );
      setStatus("error");
    } catch {
      setErrorMessage(
        "Unable to reach the server. Please check your connection and try again, or email us directly."
      );
      setStatus("error");
    } finally {
      inFlightRef.current = false;
    }
  };

  const done = status === "sent";

  return (
    <main className="min-h-screen bg-transparent pt-40 pb-24 md:pt-48 md:pb-32">
      <div className="container-wide">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* ── LEFT: EDITORIAL CONTACT DIRECTORY ── */}
          <div className="hero-enter lg:col-span-5">
            <span className="eyebrow mb-6">Contact</span>
            <h1 className="h1-text mb-6">
              Let&apos;s build something{" "}
              <span className="text-editorial-accent">great</span>
            </h1>
            <p className="body-lg mb-12">
              Whether you have a fully formed brief or just a rough idea — we&apos;re ready to listen and help you shape it into something extraordinary.
            </p>

            <ul className="mb-12 border-t border-white/10">
              {CONTACT_INFO.map((info) => (
                <li
                  key={info.label}
                  className="flex items-start gap-4 border-b border-white/10 py-5"
                >
                  <span className="mt-1 text-lavender">
                    <Icon name={info.icon} size={18} />
                  </span>
                  <div>
                    <div className="font-display text-[14px] font-semibold uppercase tracking-[0.14em] text-txt/60">
                      {info.label}
                    </div>
                    {info.icon === "mail" ? (
                      <EmailLink className="mt-1 inline-block text-[15.5px] font-semibold text-txt no-underline transition-colors hover:text-lavender" />
                    ) : info.href ? (
                      <a
                        href={info.href}
                        className="mt-1 inline-block text-[15.5px] font-semibold text-txt no-underline transition-colors hover:text-lavender"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <div className="mt-1 text-[15.5px] font-semibold text-txt">
                        {info.value}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div>
              <div className="mb-4 font-display text-[14px] font-semibold uppercase tracking-[0.14em] text-txt/60">
                Follow Us
              </div>
              <ul className="flex flex-wrap gap-2.5">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── RIGHT: ARCHITECTURAL FORM PANEL ── */}
          <div className="hero-enter-delay lg:col-span-7">
            {done ? (
              <div
                role="status"
                className="panel flex flex-col items-start gap-4 bg-white/[0.03] p-10 md:p-14"
              >
                <span className="flex h-12 w-12 items-center justify-center bg-violet text-white">
                  <Icon name="check" size={22} strokeWidth={2.6} />
                </span>
                <h2 className="h3-text text-[clamp(24px,2.8vw,32px)]">Message sent.</h2>
                <p className="body-text">
                  We&apos;ve received your message and will get back to you within 24 hours. We look forward to learning about your project.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="panel flex flex-col gap-6 bg-white/[0.03] p-7 md:p-12"
              >
                {/* Invisible anti-bot honeypot field */}
                <div aria-hidden="true" className="hidden">
                  <label htmlFor="honeypot">Leave this field empty</label>
                  <input
                    id="honeypot"
                    name="honeypot"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.honeypot}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {FIELDS.map((f) => (
                    <div key={f.id}>
                      <label htmlFor={f.id} className="field-label">
                        {f.label}
                      </label>
                      <input
                        id={f.id}
                        name={f.id}
                        type={f.type}
                        placeholder={f.placeholder}
                        autoComplete={f.autoComplete}
                        className="field"
                        value={form[f.id]}
                        onChange={handleChange}
                        required={f.required}
                        aria-invalid={!!errors[f.id]}
                        aria-describedby={errors[f.id] ? `${f.id}-error` : undefined}
                      />
                      {errors[f.id] && (
                        <div id={`${f.id}-error`} role="alert" className="field-error">
                          {errors[f.id]}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <label htmlFor="message" className="field-label">
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your project — goals, timeline, challenges..."
                    className="field resize-none"
                    value={form.message}
                    onChange={handleChange}
                    required
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    rows={5}
                  />
                  {errors.message && (
                    <div id="message-error" role="alert" className="field-error">
                      {errors.message}
                    </div>
                  )}
                </div>

                <div className="pt-2">
                  <button type="submit" className="btn btn-primary btn-lg w-full" disabled={submitting}>
                    {submitting ? "Sending..." : "Send Message"}
                    {!submitting && <ArrowRight />}
                  </button>
                </div>

                {status === "error" && (
                  <div
                    role="alert"
                    className="border border-lavender/40 bg-transparent px-4 py-3 text-sm text-txt"
                  >
                    {errorMessage}{" "}
                    <EmailLink className="font-semibold text-lavender underline" />
                  </div>
                )}

                <ul className="flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-5">
                  {["Replies within 24 hours", "No spam, ever", "Free initial consultation"].map(
                    (t) => (
                      <li key={t} className="flex items-center gap-2 text-[14px] font-medium text-txt/60">
                        <span className="h-1.5 w-1.5 bg-violet" aria-hidden="true" />
                        {t}
                      </li>
                    )
                  )}
                </ul>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
