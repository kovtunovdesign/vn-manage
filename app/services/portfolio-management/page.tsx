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
      <Section className="lg:flex lg:items-center">
        <div className="w-full">
          <h1 className="text-[42px] font-semibold leading-[1.35] text-ink lg:text-[72px]">
            Portfolio Management
          </h1>
          <p className="mt-6 text-[24px] font-medium leading-[1.35] text-muted lg:text-[34px]">
            Understand. Advise. Execute.
          </p>
          <p className="mt-8 max-w-[1450px] text-[20px] leading-[1.35] text-ink lg:mt-10 lg:text-[27px]">
            VN Manage AG provides three core client investment relationships,
            together with a dedicated partnership model for professional asset
            managers.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16">
            {OVERVIEW_CARDS.map((card) => (
              <article
                key={card.title}
                className="min-h-[180px] rounded-[14px] bg-mist px-9 py-9 lg:min-h-[250px]"
              >
                <h2 className="text-[22px] font-semibold leading-[1.35] text-ink lg:text-[25px]">
                  {card.title}
                </h2>
                <p className="mt-5 text-[18px] leading-[1.35] text-muted lg:text-[20px]">
                  {card.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section className="lg:flex lg:items-center">
        <div className="max-w-[1550px]">
          <h2 className="text-[36px] font-semibold leading-[1.35] text-ink lg:text-[62px]">
            Discretionary Asset Management
          </h2>
          <p className="mt-6 text-[24px] font-medium leading-[1.35] text-muted lg:text-[31px]">
            Professional management. Clear accountability.
          </p>
          <p className="mt-12 max-w-[1500px] text-[22px] leading-[1.35] text-ink lg:mt-16 lg:text-[28px]">
            Under a discretionary asset management mandate, VN Manage AG manages
            the client&apos;s portfolio within an agreed investment strategy,
            risk profile and mandate.
          </p>
          <p className="mt-8 max-w-[1500px] text-[22px] leading-[1.35] text-ink lg:mt-10 lg:text-[28px]">
            This solution is designed for clients who wish to delegate
            day-to-day investment decisions while retaining transparency and
            regular oversight.
          </p>
        </div>
      </Section>

      <Section className="lg:flex lg:items-center">
        <div className="max-w-[1550px]">
          <h2 className="text-[36px] font-semibold leading-[1.35] text-ink lg:text-[62px]">
            Investment Advisory
          </h2>
          <p className="mt-6 text-[24px] font-medium leading-[1.35] text-muted lg:text-[31px]">
            Independent judgement. Your final decision.
          </p>
          <p className="mt-12 max-w-[1500px] text-[22px] leading-[1.35] text-ink lg:mt-16 lg:text-[28px]">
            Investment advisory is designed for clients who want to remain
            actively involved in their investment decisions while benefiting
            from professional analysis, market knowledge and an independent
            perspective.
          </p>
          <p className="mt-8 max-w-[1500px] text-[22px] leading-[1.35] text-ink lg:mt-12 lg:text-[28px]">
            The client retains responsibility for the final investment decision.
          </p>
        </div>
      </Section>

      <Section className="lg:flex lg:items-center">
        <div className="max-w-[1550px]">
          <h2 className="text-[36px] font-semibold leading-[1.35] text-ink lg:text-[62px]">
            Execution Only
          </h2>
          <p className="mt-6 text-[24px] font-medium leading-[1.35] text-muted lg:text-[31px]">
            For sophisticated investors.
          </p>
          <p className="mt-12 max-w-[1500px] text-[22px] leading-[1.35] text-ink lg:mt-16 lg:text-[28px]">
            Execution-only services are intended for clients who already have
            their own investment strategy and do not require discretionary
            management or investment advice.
          </p>
          <p className="mt-8 max-w-[1500px] text-[22px] leading-[1.35] text-ink lg:mt-10 lg:text-[28px]">
            VN Manage AG provides the relevant execution relationship while the
            client remains responsible for investment decisions.
          </p>
        </div>
      </Section>
    </>
  );
}
