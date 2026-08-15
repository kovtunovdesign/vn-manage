import { PhotoBlock } from "@/components/PhotoBlock";
import { Section } from "@/components/Section";

export default function HomePage() {
  return (
    <>
      <Section hero>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="copy">
            <h1 className="t-display max-w-[14ch]">
              Wealth. Perspective. Continuity.
            </h1>
            <p className="t-lead">
              Independent wealth management for internationally minded private
              clients, entrepreneurs and families.
            </p>
            <p className="t-accent">
              Zurich-based. Independently owned. FINMA-authorised.
            </p>
            <p className="t-close">
              One trusted relationship. A broader view of wealth.
            </p>
          </div>
          <PhotoBlock caption="Zurich / discreet contemporary wealth context" />
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="copy">
            <h2 className="t-title uppercase">
              Independence changes the perspective
            </h2>
            <p className="t-accent">
              Wealth management without institutional constraints.
            </p>
            <p className="t-body">
              Significant wealth requires more than investment selection. It
              requires judgement, perspective and the ability to see the wider
              picture.
            </p>
            <p className="t-body">
              VN Manage AG works with a select number of private clients,
              entrepreneurs and families who value independence, discretion and
              direct access to senior expertise.
            </p>
            <p className="t-body">
              We do not seek to replace the institutions our clients work with.
              We provide an independent perspective alongside them.
            </p>
          </div>
          <PhotoBlock
            tone="alt"
            rounded={false}
            caption="Zurich / office / discreet Swiss context"
          />
        </div>
      </Section>

      <Section>
        <div className="copy max-w-[46rem]">
          <p className="t-kicker">Our approach</p>
          <h2 className="t-title mt-3">Understand. Advise. Execute.</h2>
          <p className="t-body">
            Every relationship begins with understanding what matters to the
            client—not with a predefined product.
          </p>
          <p className="t-body">
            We consider objectives, liquidity, risk, time horizon, existing
            structures and the wider context of the family&apos;s wealth.
          </p>
          <p className="t-body">
            From there, we build an investment approach designed around the
            client rather than around an institution&apos;s product range.
          </p>
          <p className="t-close">
            Clarity before complexity. Discipline before action.
          </p>
        </div>
      </Section>
    </>
  );
}
