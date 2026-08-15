import type { Metadata } from "next";
import { PhotoBlock } from "@/components/PhotoBlock";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Beyond Portfolio Management",
};

const AREAS = [
  "Real Estate",
  "Financing",
  "International Mobility",
  "Education",
  "Business Opportunities",
  "Significant Acquisitions",
] as const;

export default function BeyondPortfolioManagementPage() {
  return (
    <>
      <Section className="lg:flex lg:items-center">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,850px)_minmax(0,730px)] lg:gap-[100px]">
          <div>
            <h1 className="max-w-[850px] text-[40px] font-semibold leading-[1.35] text-ink lg:text-[60px]">
              Beyond Portfolio Management
            </h1>
            <p className="mt-8 max-w-[820px] text-[20px] leading-[1.35] text-muted lg:mt-10 lg:text-[27px]">
              Wealth rarely exists in isolation. For selected clients, our role
              extends beyond traditional investment management.
            </p>
            <p className="mt-10 max-w-[820px] text-[20px] font-medium leading-[1.35] text-ink lg:mt-14 lg:text-[28px]">
              Where appropriate, VN Manage AG can coordinate access to
              established specialists in areas including real estate, financing,
              international mobility, education, business opportunities and
              significant acquisitions.
            </p>
          </div>
          <PhotoBlock
            className="min-h-[460px] w-full lg:h-[780px]"
            caption={"International private wealth context\nArchitecture / travel / family continuity"}
            captionClassName="text-[23px] font-medium leading-[1.32]"
          />
        </div>
      </Section>

      <Section>
        <h2 className="max-w-[1500px] text-[34px] font-semibold leading-[1.32] text-ink lg:text-[58px]">
          One relationship. Multiple dimensions of wealth.
        </h2>
        <p className="mt-8 max-w-[1450px] text-[20px] leading-[1.32] text-muted lg:mt-12 lg:text-[27px]">
          These services are provided by independent specialist partners. VN
          Manage AG&apos;s role is to provide coordination, perspective and
          access—while maintaining clarity around professional
          responsibilities.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3 lg:mt-12">
          {AREAS.map((area) => (
            <article
              key={area}
              className="flex min-h-[120px] items-center rounded-[12px] bg-mist px-8 py-10 lg:min-h-[160px]"
            >
              <h3 className="text-[22px] font-medium leading-[1.32] text-ink">
                {area}
              </h3>
            </article>
          ))}
        </div>
      </Section>

      <Section className="lg:flex lg:items-center">
        <div className="max-w-[1550px]">
          <h2 className="text-[32px] font-semibold leading-normal text-ink lg:text-[54px]">
            When wealth becomes international, perspective becomes essential.
          </h2>
          <p className="mt-8 text-[20px] leading-normal text-ink lg:mt-10 lg:text-[27px]">
            Entrepreneurs and internationally active families often have
            financial interests spanning several jurisdictions, institutions and
            generations.
          </p>
          <p className="mt-8 text-[22px] font-medium text-pine lg:mt-10 lg:text-[29px]">
            We help bring these dimensions into a coherent framework.
          </p>
          <p className="mt-8 text-[20px] leading-normal text-ink lg:mt-10 lg:text-[27px]">
            Investment portfolios, liquidity, financing, real estate and other
            significant financial decisions can be considered within one broader
            perspective.
          </p>
          <p className="mt-12 text-[26px] font-semibold leading-normal text-ink lg:mt-16 lg:text-[38px]">
            The objective is not complexity.
            <br />
            It is coherence.
          </p>
        </div>
      </Section>
    </>
  );
}
