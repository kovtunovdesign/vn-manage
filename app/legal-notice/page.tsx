import type { Metadata } from "next";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Legal Notice",
};

export default function LegalNoticePage() {
  return (
    <Section>
      <h1 className="t-display">Legal Notice</h1>
    </Section>
  );
}
