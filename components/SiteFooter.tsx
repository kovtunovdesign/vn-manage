import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-ink px-[24px] py-[56px] text-white sm:px-[40px] lg:h-[360px] lg:px-[120px] lg:py-[72px]">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-[25px] font-semibold leading-[1.3]">VN MANAGE AG</p>
          <p className="mt-3 text-[24px] font-medium leading-[1.3] lg:text-[28px]">
            Wealth. Perspective. Continuity.
          </p>
        </div>
        <div className="max-w-[560px] text-[17px] leading-[1.3] text-footer-muted">
          <p>The One · Seefeldstrasse 287 · 8008 Zurich · Switzerland</p>
          <p className="mt-2">
            natalia.voychuk@vnmanage.com · +41 76 280 88 93
          </p>
          <nav
            aria-label="Legal"
            className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[16px]"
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
