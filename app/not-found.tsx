import Link from "next/link";
import { Section } from "@/components/Section";

export default function NotFound() {
  return (
    <Section>
      <h1 className="t-display">Page not found</h1>
      <p className="t-lead mt-4">
        The page you requested is not part of this prototype.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block text-[15px] font-medium text-pine hover:underline"
      >
        VN MANAGE AG
      </Link>
    </Section>
  );
}
