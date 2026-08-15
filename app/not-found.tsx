import Link from "next/link";
import { Section } from "@/components/Section";

export default function NotFound() {
  return (
    <Section className="lg:flex lg:items-center">
      <div className="max-w-[900px]">
        <h1 className="text-[42px] font-semibold text-ink lg:text-[58px]">Page not found</h1>
        <p className="mt-6 text-[22px] text-muted">
          The page you requested is not part of this prototype.
        </p>
        <Link
          href="/"
          className="mt-10 inline-block text-[18px] font-medium text-pine hover:underline"
        >
          VN MANAGE AG
        </Link>
      </div>
    </Section>
  );
}
