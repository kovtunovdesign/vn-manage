"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

const INTERESTS = [
  "Portfolio Management",
  "Beyond Portfolio Management",
  "Professional Asset Manager Partnership",
  "Other",
] as const;

const fieldClass =
  "h-[76px] w-full rounded-[10px] bg-mist px-5 pt-3.5 text-left focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-pine";
const labelClass = "block text-[11px] font-medium tracking-[0.08em] text-muted";
const inputClass =
  "mt-1 w-full bg-transparent text-[16px] leading-snug text-ink placeholder:text-ink/70 focus:outline-none";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="copy">
        <h2 className="t-title">Contact form</h2>
        <p className="t-lead">
          Share a few details and VN Manage AG will contact you to arrange a
          consultation.
        </p>
        <p className="t-accent">Thank you. VN Manage AG will be in touch.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-[920px]">
      <h2 className="t-title">Contact form</h2>
      <p className="t-lead mt-4">
        Share a few details and VN Manage AG will contact you to arrange a
        consultation.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <label className={fieldClass}>
          <span className={labelClass}>NAME</span>
          <input
            required
            name="name"
            autoComplete="name"
            placeholder="Your name"
            className={inputClass}
          />
        </label>
        <label className={fieldClass}>
          <span className={labelClass}>EMAIL OR PHONE</span>
          <input
            required
            name="contact"
            autoComplete="email"
            placeholder="Your preferred contact details"
            className={inputClass}
          />
        </label>
      </div>

      <label className={`${fieldClass} mt-4 block`}>
        <span className={labelClass}>AREA OF INTEREST</span>
        <select
          required
          name="interest"
          defaultValue=""
          className={`${inputClass} appearance-none`}
        >
          <option value="" disabled>
            Portfolio Management  /  Beyond Portfolio Management  /  Professional Asset Manager Partnership  /  Other
          </option>
          {INTERESTS.map((interest) => (
            <option key={interest} value={interest}>
              {interest}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-4 block min-h-[112px] rounded-[10px] bg-mist px-5 pt-3.5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-pine">
        <span className={labelClass}>MESSAGE</span>
        <textarea
          name="message"
          rows={3}
          placeholder="Brief description of your enquiry"
          className={`${inputClass} resize-none`}
        />
      </label>

      <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <label className="flex max-w-[40rem] items-start gap-3 text-[14px] leading-relaxed text-muted">
          <input
            required
            type="checkbox"
            name="privacy"
            className="mt-0.5 size-5 shrink-0 border-2 border-ink accent-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          />
          <span>
            I agree to the processing of my information in accordance with the{" "}
            <Link href="/privacy" className="underline decoration-from-font underline-offset-2 hover:text-ink">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center rounded-[8px] bg-pine px-5 text-[15px] font-medium text-white transition-colors hover:bg-[#1f3b31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
        >
          Send form
        </button>
      </div>
    </form>
  );
}
