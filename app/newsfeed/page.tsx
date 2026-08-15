import type { Metadata } from "next";
import { NewsfeedLibrary } from "@/components/NewsfeedLibrary";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Newsfeed",
};

export default function NewsfeedPage() {
  return (
    <Section>
      <NewsfeedLibrary />
    </Section>
  );
}
