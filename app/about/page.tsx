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
      <Section className="lg:flex lg:items-center">
        <div className="max-w-[1550px]">
          <h1 className="text-[34px] font-semibold leading-normal text-ink sm:text-[44px] lg:text-[52px]">
            Independent wealth management should be built around the client—not
            around the institution.
          </h1>
          <p className="mt-10 max-w-[1500px] text-[20px] leading-normal text-ink lg:mt-14 lg:text-[27px]">
            VN Manage AG provides discreet, highly personalised wealth
            management and investment solutions for clients whose financial
            affairs extend beyond a single portfolio, institution or
            jurisdiction.
          </p>
          <p className="mt-10 max-w-[1500px] text-[20px] leading-normal text-ink lg:mt-14 lg:text-[27px]">
            With more than two decades of experience across international
            financial markets, private banking and asset management, we bring
            institutional investment discipline together with the perspective of
            an independent partner.
          </p>
          <p className="mt-14 text-[26px] font-medium text-pine lg:mt-16 lg:text-[38px]">
            One trusted relationship. A broader view of wealth.
          </p>
        </div>
      </Section>

      <Section className="lg:flex lg:items-center">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,850px)_minmax(0,620px)] lg:gap-[210px]">
          <div>
            <h2 className="text-[42px] font-semibold leading-normal text-ink lg:text-[58px]">
              Natalia Voychuk
            </h2>
            <p className="mt-3 text-[22px] font-medium text-pine lg:text-[25px]">
              Founder &amp; Managing Partner
            </p>
            <p className="mt-8 text-[20px] leading-normal text-ink lg:text-[24px]">
              More than 20 years across international financial markets, private
              banking, asset management and investment advisory.
            </p>
            <p className="mt-8 text-[18px] leading-normal text-ink lg:text-[23px]">
              Natalia Voychuk founded VN Manage AG with a simple conviction:
              Independent wealth management should be built around the
              client—not around the institution.
            </p>
            <p className="mt-8 text-[18px] leading-normal text-ink lg:text-[22px]">
              Her experience across financial markets and private banking
              provides a practical understanding of investment management,
              client relationships and the broader considerations surrounding
              international private wealth.
            </p>
            <p className="mt-10 text-[18px] leading-normal text-muted lg:text-[21px]">
              VN Manage AG combines this experience with a deliberately
              selective client model.
            </p>
          </div>
          <PhotoBlock
            tone="alt"
            rounded={false}
            className="min-h-[480px] w-full lg:h-[780px]"
            caption="Natalia Voychuk / founder portrait"
            captionClassName="text-[20px] font-normal leading-normal"
          />
        </div>
      </Section>

      <Section>
        <h2 className="text-[32px] font-semibold uppercase leading-normal text-ink lg:text-[48px]">
          A selective relationship
        </h2>
        <p className="mt-6 text-[22px] font-medium text-pine lg:text-[28px]">
          VN Manage AG is intentionally not designed for everyone.
        </p>
        <p className="mt-5 max-w-[1500px] text-[18px] leading-normal text-ink lg:text-[23px]">
          We work with a limited number of clients where our experience,
          independence and network can make a meaningful difference.
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-5">
          {VALUES.map((value) => (
            <article
              key={value.title}
              className="w-full bg-mist px-[26px] py-5 sm:w-[calc(50%-10px)] lg:min-h-[120px] xl:w-[520px]"
            >
              <h3 className="text-[22px] font-semibold text-pine">{value.title}</h3>
              <p className="mt-2 text-[16px] leading-normal text-ink">{value.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="lg:flex lg:items-center">
        <div className="max-w-[1500px]">
          <h2 className="text-[36px] font-semibold leading-normal text-ink lg:text-[58px]">
            Independent. Swiss. International.
          </h2>
          <p className="mt-10 text-[22px] leading-normal text-ink lg:mt-14 lg:text-[28px]">
            Based in Zurich, one of Europe&apos;s leading financial centres, VN
            Manage AG operates within the Swiss financial-market framework and
            serves internationally minded private clients.
          </p>
          <p className="mt-10 text-[24px] font-medium text-pine lg:mt-14 lg:text-[30px]">
            VN Manage AG is authorised by the Swiss Financial Market Supervisory
            Authority (FINMA).
          </p>
        </div>
      </Section>
    </>
  );
}
