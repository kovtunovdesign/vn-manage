import type { Metadata } from "next";
import { PhotoBlock } from "@/components/PhotoBlock";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "About",
};

const VALUES = [
  {
    title: "Independence",
    body: "An objective perspective beyond a single bank or product provider.",
  },
  {
    title: "Discretion",
    body: "A private and direct relationship with senior decision-makers.",
  },
  {
    title: "Experience",
    body: "More than two decades across financial markets and private banking.",
  },
  {
    title: "Perspective",
    body: "Investment decisions considered within the broader context of wealth.",
  },
  {
    title: "Continuity",
    body: "A long-term relationship built on trust rather than transactions.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <Section hero>
        <div className="copy max-w-[46rem]">
          <h1 className="t-display">
            Independent wealth management should be built around the client—not
            around the institution.
          </h1>
          <p className="t-body">
            VN Manage AG provides discreet, highly personalised wealth
            management and investment solutions for clients whose financial
            affairs extend beyond a single portfolio, institution or
            jurisdiction.
          </p>
          <p className="t-body">
            With more than two decades of experience across international
            financial markets, private banking and asset management, we bring
            institutional investment discipline together with the perspective of
            an independent partner.
          </p>
          <p className="t-close text-pine">
            One trusted relationship. A broader view of wealth.
          </p>
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="copy">
            <h2 className="t-title">Natalia Voychuk</h2>
            <p className="t-accent mt-2">Founder &amp; Managing Partner</p>
            <p className="t-body">
              More than 20 years across international financial markets, private
              banking, asset management and investment advisory.
            </p>
            <p className="t-body">
              Natalia Voychuk founded VN Manage AG with a simple conviction:
              Independent wealth management should be built around the
              client—not around the institution.
            </p>
            <p className="t-body">
              Her experience across financial markets and private banking
              provides a practical understanding of investment management,
              client relationships and the broader considerations surrounding
              international private wealth.
            </p>
            <p className="t-body text-muted">
              VN Manage AG combines this experience with a deliberately
              selective client model.
            </p>
          </div>
          <PhotoBlock
            tone="alt"
            rounded={false}
            caption="Natalia Voychuk / founder portrait"
          />
        </div>
      </Section>

      <Section>
        <div className="copy">
          <h2 className="t-title uppercase">A selective relationship</h2>
          <p className="t-accent">
            VN Manage AG is intentionally not designed for everyone.
          </p>
          <p className="t-body">
            We work with a limited number of clients where our experience,
            independence and network can make a meaningful difference.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {VALUES.map((value) => (
            <article key={value.title} className="bg-mist px-6 py-5">
              <h3 className="text-[17px] font-semibold text-pine">{value.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink">{value.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="copy max-w-[46rem]">
          <h2 className="t-title">Independent. Swiss. International.</h2>
          <p className="t-body">
            Based in Zurich, one of Europe&apos;s leading financial centres, VN
            Manage AG operates within the Swiss financial-market framework and
            serves internationally minded private clients.
          </p>
          <p className="t-accent">
            VN Manage AG is authorised by the Swiss Financial Market Supervisory
            Authority (FINMA).
          </p>
        </div>
      </Section>
    </>
  );
}
