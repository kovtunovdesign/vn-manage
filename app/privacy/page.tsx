import type { Metadata } from "next";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Privacy",
};

export default function PrivacyPage() {
  return (
    <Section>
      <h1 className="t-display">Privacy</h1>
    </Section>
  );
}
