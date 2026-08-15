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
  "h-[92px] w-full rounded-[10px] bg-mist px-6 pt-4 text-left focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-pine";
const labelClass = "block text-[14px] font-medium tracking-[0.04em] text-muted";
const inputClass =
  "mt-1 w-full bg-transparent text-[20px] leading-[1.32] text-ink placeholder:text-ink/80 focus:outline-none";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="max-w-[1100px]">
        <h2 className="text-[36px] font-semibold leading-[1.32] text-ink lg:text-[60px]">
          Contact form
        </h2>
        <p className="mt-8 text-[22px] leading-[1.32] text-muted lg:text-[27px]">
          Share a few details and VN Manage AG will contact you to arrange a
          consultation.
        </p>
        <p className="mt-12 text-[24px] font-medium text-pine">
          Thank you. VN Manage AG will be in touch.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <h2 className="text-[36px] font-semibold leading-[1.32] text-ink lg:text-[60px]">
        Contact form
      </h2>
      <p className="mt-6 max-w-[1450px] text-[20px] leading-[1.32] text-muted lg:mt-8 lg:text-[27px]">
        Share a few details and VN Manage AG will contact you to arrange a
        consultation.
      </p>

      <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-2">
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

      <label className={`${fieldClass} mt-5 block`}>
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

      <label className="mt-5 block min-h-[130px] rounded-[10px] bg-mist px-6 pt-4 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-pine">
        <span className={labelClass}>MESSAGE</span>
        <textarea
          name="message"
          rows={3}
          placeholder="Brief description of your enquiry"
          className={`${inputClass} resize-none`}
        />
      </label>

      <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <label className="flex max-w-[1100px] items-start gap-4 text-[17px] leading-[1.32] text-muted">
          <input
            required
            type="checkbox"
            name="privacy"
            className="mt-0.5 size-6 shrink-0 border-2 border-ink accent-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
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
          className="inline-flex h-[62px] min-w-[138px] items-center justify-center rounded-[8px] bg-pine px-6 text-[17px] font-medium text-white transition-colors hover:bg-[#1f3b31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
        >
          Send form
        </button>
      </div>
    </form>
  );
}
