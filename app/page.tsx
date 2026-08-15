import { PhotoBlock } from "@/components/PhotoBlock";
import { Section } from "@/components/Section";

export default function HomePage() {
  return (
    <>
      <Section className="lg:flex lg:items-center">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,800px)_minmax(0,790px)] lg:gap-[90px]">
          <div>
            <h1 className="max-w-[800px] text-[42px] font-semibold leading-[1.35] text-ink sm:text-[56px] lg:text-[72px]">
              Wealth. Perspective. Continuity.
            </h1>
            <p className="mt-8 max-w-[760px] text-[22px] leading-[1.35] text-muted lg:mt-10 lg:text-[32px]">
              Independent wealth management for internationally minded private
              clients, entrepreneurs and families.
            </p>
            <p className="mt-8 max-w-[760px] text-[20px] font-medium text-pine lg:mt-10 lg:text-[24px]">
              Zurich-based. Independently owned. FINMA-authorised.
            </p>
            <p className="mt-5 max-w-[760px] text-[22px] font-medium text-ink lg:text-[28px]">
              One trusted relationship. A broader view of wealth.
            </p>
          </div>
          <PhotoBlock
            className="min-h-[420px] w-full lg:h-[820px]"
            caption="Zurich / discreet contemporary wealth context"
          />
        </div>
      </Section>

      <Section className="lg:flex lg:items-center">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,900px)_minmax(0,620px)] lg:gap-[160px]">
          <div>
            <h2 className="max-w-[900px] text-[32px] font-semibold uppercase leading-normal text-ink lg:text-[48px]">
              Independence changes the perspective
            </h2>
            <p className="mt-6 text-[22px] font-medium text-pine lg:mt-8 lg:text-[28px]">
              Wealth management without institutional constraints.
            </p>
            <p className="mt-8 max-w-[900px] text-[18px] leading-normal text-ink lg:mt-10 lg:text-[23px]">
              Significant wealth requires more than investment selection. It
              requires judgement, perspective and the ability to see the wider
              picture.
            </p>
            <p className="mt-8 max-w-[900px] text-[18px] leading-normal text-ink lg:mt-10 lg:text-[23px]">
              VN Manage AG works with a select number of private clients,
              entrepreneurs and families who value independence, discretion and
              direct access to senior expertise.
            </p>
            <p className="mt-8 max-w-[900px] text-[18px] leading-normal text-ink lg:mt-10 lg:text-[23px]">
              We do not seek to replace the institutions our clients work with.
              We provide an independent perspective alongside them.
            </p>
          </div>
          <PhotoBlock
            tone="alt"
            rounded={false}
            className="min-h-[420px] w-full lg:h-[760px]"
            caption="Zurich / office / discreet Swiss context"
            captionClassName="text-[20px] font-normal leading-normal"
          />
        </div>
      </Section>

      <Section className="lg:flex lg:items-center">
        <div className="max-w-[1500px]">
          <p className="text-[18px] font-semibold uppercase tracking-[0.06em] text-pine">
            Our approach
          </p>
          <h2 className="mt-4 text-[36px] font-semibold leading-normal text-ink lg:mt-6 lg:text-[58px]">
            Understand. Advise. Execute.
          </h2>
          <p className="mt-8 text-[20px] leading-normal text-ink lg:mt-10 lg:text-[27px]">
            Every relationship begins with understanding what matters to the
            client—not with a predefined product.
          </p>
          <p className="mt-8 text-[20px] leading-normal text-ink lg:mt-10 lg:text-[27px]">
            We consider objectives, liquidity, risk, time horizon, existing
            structures and the wider context of the family&apos;s wealth.
          </p>
          <p className="mt-8 text-[20px] leading-normal text-ink lg:mt-10 lg:text-[27px]">
            From there, we build an investment approach designed around the
            client rather than around an institution&apos;s product range.
          </p>
          <p className="mt-12 text-[26px] font-semibold leading-normal text-ink lg:mt-16 lg:text-[38px]">
            Clarity before complexity. Discipline before action.
          </p>
        </div>
      </Section>
    </>
  );
}
