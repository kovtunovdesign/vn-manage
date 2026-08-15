import type { Metadata } from "next";
import { PhotoBlock } from "@/components/PhotoBlock";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Partnership",
};

export default function PartnershipPage() {
  return (
    <>
      <Section hero>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="copy">
            <h1 className="t-display max-w-[16ch]">
              Professional Asset Manager Partnership
            </h1>
            <p className="t-lead">
              Infrastructure and European banking access for independent asset
              managers.
            </p>
          </div>
          <PhotoBlock caption={"European banking infrastructure\nProfessional partnership / architecture"} />
        </div>
      </Section>

      <Section>
        <div className="copy">
          <h2 className="t-title">
            VN Manage AG also works with professional asset managers in Europe.
          </h2>
          <p className="t-body">
            Where appropriate, we can help establish an efficient relationship
            between the external asset manager, the underlying client and
            European banking infrastructure.
          </p>
          <p className="t-body">
            This enables independent asset managers to provide their clients
            with access to established European banking relationships while
            maintaining their own investment-management role.
          </p>
          <p className="t-body text-muted">
            The precise structure is determined individually and remains subject
            to applicable regulatory, contractual and client-classification
            requirements.
          </p>
        </div>
      </Section>
    </>
  );
}
