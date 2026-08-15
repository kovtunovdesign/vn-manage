import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      <Section hero>
        <div className="copy">
          <h1 className="t-display">A private conversation.</h1>
          <p className="t-lead max-w-[42rem]">
            Whether you are looking for professional management of your
            investment portfolio, independent investment advice, execution
            services or a coordinated solution for your family&apos;s wider
            international wealth requirements, we would be pleased to hear from
            you.
          </p>
        </div>
        <div className="mt-10 grid gap-8 rounded-[12px] bg-mist px-6 py-8 sm:px-8 md:grid-cols-2">
          <div>
            <h2 className="text-[18px] font-semibold text-ink">VN Manage AG</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink">
              The One
              <br />
              Seefeldstrasse 287
              <br />
              8008 Zurich
              <br />
              Switzerland
            </p>
          </div>
          <div>
            <p className="text-[15px] font-medium leading-relaxed text-ink">
              Natalia Voychuk
              <br />
              Managing Partner
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink">
              Email:&nbsp;
              <a
                href="mailto:natalia.voychuk@vnmanage.com"
                className="hover:underline"
              >
                natalia.voychuk@vnmanage.com
              </a>
              <br />
              Tel.:{" "}
              <a href="tel:+41762808893" className="hover:underline">
                +41 76 280 88 93
              </a>
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <ContactForm />
      </Section>
    </>
  );
}
