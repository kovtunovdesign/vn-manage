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
      <Section hero>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="copy">
            <h1 className="t-display max-w-[14ch]">
              Beyond Portfolio Management
            </h1>
            <p className="t-lead">
              Wealth rarely exists in isolation. For selected clients, our role
              extends beyond traditional investment management.
            </p>
            <p className="t-body">
              Where appropriate, VN Manage AG can coordinate access to
              established specialists in areas including real estate, financing,
              international mobility, education, business opportunities and
              significant acquisitions.
            </p>
          </div>
          <PhotoBlock caption={"International private wealth context\nArchitecture / travel / family continuity"} />
        </div>
      </Section>

      <Section>
        <div className="copy">
          <h2 className="t-title">
            One relationship. Multiple dimensions of wealth.
          </h2>
          <p className="t-lead max-w-[42rem]">
            These services are provided by independent specialist partners. VN
            Manage AG&apos;s role is to provide coordination, perspective and
            access—while maintaining clarity around professional
            responsibilities.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {AREAS.map((area) => (
            <article
              key={area}
              className="flex min-h-[96px] items-center rounded-[12px] bg-mist px-6 py-6"
            >
              <h3 className="text-[17px] font-medium text-ink">{area}</h3>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="copy">
          <h2 className="t-title">
            When wealth becomes international, perspective becomes essential.
          </h2>
          <p className="t-body">
            Entrepreneurs and internationally active families often have
            financial interests spanning several jurisdictions, institutions and
            generations.
          </p>
          <p className="t-accent">
            We help bring these dimensions into a coherent framework.
          </p>
          <p className="t-body">
            Investment portfolios, liquidity, financing, real estate and other
            significant financial decisions can be considered within one broader
            perspective.
          </p>
          <p className="t-close">
            The objective is not complexity.
            <br />
            It is coherence.
          </p>
        </div>
      </Section>
    </>
  );
}
