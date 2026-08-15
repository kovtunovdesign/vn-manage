import type { Metadata } from "next";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Portfolio Management",
};

const OVERVIEW_CARDS = [
  {
    title: "Discretionary Asset Management",
    body: "For clients who want professional management and ongoing oversight.",
  },
  {
    title: "Investment Advisory",
    body: "For clients who want professional advice while retaining the final decision.",
  },
  {
    title: "Execution Only",
    body: "For experienced investors and professional market participants.",
  },
] as const;

export default function PortfolioManagementPage() {
  return (
    <>
      <Section hero>
        <div className="copy">
          <h1 className="t-display">Portfolio Management</h1>
          <p className="t-lead">Understand. Advise. Execute.</p>
          <p className="t-body">
            VN Manage AG provides three core client investment relationships,
            together with a dedicated partnership model for professional asset
            managers.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {OVERVIEW_CARDS.map((card) => (
            <article key={card.title} className="rounded-[12px] bg-mist px-6 py-7">
              <h2 className="text-[18px] font-semibold leading-snug text-ink">
                {card.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="copy">
          <h2 className="t-title">Discretionary Asset Management</h2>
          <p className="t-lead">Professional management. Clear accountability.</p>
          <p className="t-body">
            Under a discretionary asset management mandate, VN Manage AG manages
            the client&apos;s portfolio within an agreed investment strategy,
            risk profile and mandate.
          </p>
          <p className="t-body">
            This solution is designed for clients who wish to delegate
            day-to-day investment decisions while retaining transparency and
            regular oversight.
          </p>
        </div>
      </Section>

      <Section>
        <div className="copy">
          <h2 className="t-title">Investment Advisory</h2>
          <p className="t-lead">Independent judgement. Your final decision.</p>
          <p className="t-body">
            Investment advisory is designed for clients who want to remain
            actively involved in their investment decisions while benefiting
            from professional analysis, market knowledge and an independent
            perspective.
          </p>
          <p className="t-body">
            The client retains responsibility for the final investment decision.
          </p>
        </div>
      </Section>

      <Section>
        <div className="copy">
          <h2 className="t-title">Execution Only</h2>
          <p className="t-lead">For sophisticated investors.</p>
          <p className="t-body">
            Execution-only services are intended for clients who already have
            their own investment strategy and do not require discretionary
            management or investment advice.
          </p>
          <p className="t-body">
            VN Manage AG provides the relevant execution relationship while the
            client remains responsible for investment decisions.
          </p>
        </div>
      </Section>
    </>
  );
}
