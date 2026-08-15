import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="page-wrap flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between md:py-16">
        <div>
          <p className="text-[18px] font-semibold tracking-[0.02em]">VN MANAGE AG</p>
          <p className="mt-2 text-[16px] font-medium text-white/90">
            Wealth. Perspective. Continuity.
          </p>
        </div>
        <div className="max-w-[420px] text-[14px] leading-relaxed text-footer-muted">
          <p>The One · Seefeldstrasse 287 · 8008 Zurich · Switzerland</p>
          <p className="mt-1.5">
            natalia.voychuk@vnmanage.com · +41 76 280 88 93
          </p>
          <nav
            aria-label="Legal"
            className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13px]"
          >
            <Link href="/regulatory" className="hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Regulatory Information
            </Link>
            <Link href="/privacy" className="hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Privacy
            </Link>
            <Link href="/legal-notice" className="hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Legal Notice
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
