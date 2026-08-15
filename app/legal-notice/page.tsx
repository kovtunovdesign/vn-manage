import type { Metadata } from "next";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Legal Notice",
};

export default function LegalNoticePage() {
  return (
    <Section className="lg:flex lg:items-center">
      <div className="max-w-[1100px]">
        <h1 className="text-[42px] font-semibold leading-normal text-ink lg:text-[58px]">
          Legal Notice
        </h1>
      </div>
    </Section>
  );
}
