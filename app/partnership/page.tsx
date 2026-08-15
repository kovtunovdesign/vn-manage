import type { Metadata } from "next";
import { PhotoBlock } from "@/components/PhotoBlock";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Partnership",
};

export default function PartnershipPage() {
  return (
    <>
      <Section className="lg:flex lg:items-center">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,900px)_minmax(0,720px)] lg:gap-[60px]">
          <div>
            <h1 className="max-w-[900px] text-[36px] font-semibold leading-[1.35] text-ink lg:text-[58px]">
              Professional Asset Manager Partnership
            </h1>
            <p className="mt-8 max-w-[840px] text-[22px] font-medium leading-[1.35] text-muted lg:mt-10 lg:text-[30px]">
              Infrastructure and European banking access for independent asset
              managers.
            </p>
          </div>
          <PhotoBlock
            className="min-h-[460px] w-full lg:h-[780px]"
            caption={"European banking infrastructure\nProfessional partnership / architecture"}
            captionClassName="text-[23px] font-medium leading-[1.32]"
          />
        </div>
      </Section>

      <Section className="lg:flex lg:items-center">
        <div className="max-w-[1550px]">
          <h2 className="text-[32px] font-semibold leading-normal text-ink lg:text-[54px]">
            VN Manage AG also works with professional asset managers in Europe.
          </h2>
          <p className="mt-10 text-[22px] leading-normal text-ink lg:mt-12 lg:text-[28px]">
            Where appropriate, we can help establish an efficient relationship
            between the external asset manager, the underlying client and
            European banking infrastructure.
          </p>
          <p className="mt-10 text-[22px] leading-normal text-ink lg:mt-12 lg:text-[28px]">
            This enables independent asset managers to provide their clients
            with access to established European banking relationships while
            maintaining their own investment-management role.
          </p>
          <p className="mt-10 text-[20px] leading-normal text-muted lg:mt-14 lg:text-[27px]">
            The precise structure is determined individually and remains subject
            to applicable regulatory, contractual and client-classification
            requirements.
          </p>
        </div>
      </Section>
    </>
  );
}
