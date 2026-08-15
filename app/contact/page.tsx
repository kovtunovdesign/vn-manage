import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      <Section className="lg:flex lg:items-center">
        <div className="w-full">
          <h1 className="text-[40px] font-semibold leading-[1.35] text-ink lg:text-[62px]">
            A private conversation.
          </h1>
          <p className="mt-8 max-w-[1500px] text-[20px] leading-[1.35] text-muted lg:mt-10 lg:text-[27px]">
            Whether you are looking for professional management of your
            investment portfolio, independent investment advice, execution
            services or a coordinated solution for your family&apos;s wider
            international wealth requirements, we would be pleased to hear from
            you.
          </p>
          <div className="mt-12 grid gap-8 rounded-[14px] bg-mist px-8 py-10 sm:px-12 lg:mt-16 lg:grid-cols-2 lg:py-11">
            <div>
              <h2 className="text-[24px] font-semibold leading-[1.35] text-ink lg:text-[27px]">
                VN Manage AG
              </h2>
              <p className="mt-4 text-[20px] leading-[1.35] text-ink lg:text-[22px]">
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
              <p className="text-[20px] font-medium leading-[1.35] text-ink lg:text-[22px]">
                Natalia Voychuk
                <br />
                Managing Partner
              </p>
              <p className="mt-6 text-[20px] leading-[1.35] text-ink lg:text-[22px]">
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
        </div>
      </Section>

      <Section className="lg:flex lg:items-center">
        <ContactForm />
      </Section>
    </>
  );
}
