import type { Metadata } from "next";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Regulatory",
};

const AUTHORITIES = [
  {
    name: "FINMA",
    role: "Swiss Financial Market Supervisory Authority",
    urlLabel:
      "finma.ch/en/authorisation/portfolio-managers-and-trustees/vermoegensverwalter/",
    href: "https://www.finma.ch/en/authorisation/portfolio-managers-and-trustees/vermoegensverwalter/",
  },
  {
    name: "AOOS",
    role: "Supervisory Organisation",
    urlLabel: "aoos.ch",
    href: "https://www.aoos.ch/",
  },
  {
    name: "OSFIN",
    role: "Recognised Ombudsman",
    urlLabel: "osfin.ch/en/",
    href: "https://osfin.ch/en/",
  },
] as const;

const CLIENT_CARDS = [
  {
    title: "Client information",
    body: "Depending on the nature of the service and the client's classification, this includes information concerning the scope and characteristics of the services, associated risks and costs, conflicts of interest, client classification and applicable client rights.",
  },
  {
    title: "Investment risks",
    body: "Investing involves risks. The value of financial instruments may rise or fall and investors may lose part or all of their invested capital. Past performance, historical returns and other historical information are not indicative of future performance. VN Manage AG does not guarantee investment returns or the preservation of capital.",
  },
  {
    title: "Suitability and appropriateness",
    body: "The relevant assessment takes into account the client's circumstances, objectives, knowledge and experience and the nature of the financial service provided, to the extent required by applicable law.",
  },
] as const;

const DOCUMENT_LINKS = [
  "Legal disclaimer",
  "Tax, legal and other specialist matters",
  "Third-party information",
  "Website information",
  "Applicable law",
  "Privacy Policy",
] as const;

export default function RegulatoryPage() {
  return (
    <>
      <Section>
        <div className="copy">
          <h1 className="t-display">Regulatory &amp; Legal Information</h1>
          <p className="t-accent">Swiss regulated. Independently positioned.</p>
          <p className="t-body">
            VN Manage AG is a Swiss financial institution authorised by the Swiss
            Financial Market Supervisory Authority (FINMA) as a portfolio manager
            (Vermögensverwalter) under the Swiss Financial Institutions Act
            (FinIA).
          </p>
          <p className="t-body text-muted">FINMA authorisation: 24 June 2026</p>
          <p className="t-body">
            VN Manage AG is subject to ongoing supervision by AOOS –
            Schweizerische Aktiengesellschaft für Aufsicht, a supervisory
            organisation authorised and supervised by FINMA.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {AUTHORITIES.map((item) => (
            <article
              key={item.name}
              className="rounded-[4px] border border-line bg-mist px-6 py-6"
            >
              <h2 className="text-[18px] font-semibold text-pine">{item.name}</h2>
              <p className="mt-2 text-[15px] font-medium text-ink">{item.role}</p>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block break-all text-[13px] leading-relaxed text-muted hover:text-ink hover:underline"
              >
                {item.urlLabel}
              </a>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="copy">
          <h2 className="t-title">Client information</h2>
          <p className="t-lead">
            VN Manage AG provides clients with the information required under
            applicable Swiss financial-market legislation before entering into a
            contractual relationship.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {CLIENT_CARDS.map((card) => (
            <article
              key={card.title}
              className="rounded-[4px] border border-line bg-mist px-6 py-6"
            >
              <h3 className="text-[17px] font-semibold text-pine">{card.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink">{card.body}</p>
            </article>
          ))}
        </div>
        <p className="t-body mt-8 text-muted">
          VN Manage AG applies the applicable Swiss regulatory requirements
          concerning client onboarding, suitability and/or appropriateness,
          information, documentation and transparency.
        </p>
      </Section>

      <Section>
        <div className="copy">
          <h2 className="t-title">External specialists</h2>
          <p className="t-body">
            VN Manage AG may, where appropriate, coordinate access to independent
            external specialists in areas such as real estate, financing,
            taxation, legal matters, international mobility, education or other
            areas relevant to private wealth.
          </p>
          <p className="t-body text-muted">
            Such specialists act independently and remain responsible for their
            own professional advice, services and contractual relationships. VN
            Manage AG does not provide legal, tax, immigration or other specialist
            advice unless expressly agreed and legally permitted.
          </p>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <article className="rounded-[4px] border border-line bg-mist px-6 py-6">
            <h3 className="text-[17px] font-semibold text-pine">Ombudsman</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink">
              VN Manage AG is affiliated with the applicable recognised
              ombudsman body: OSFIN – Organisation de Surveillance Financière.
              The ombudsman procedure provides a mechanism for the mediation of
              disputes between clients and financial service providers in
              accordance with applicable Swiss financial-services legislation.
            </p>
            <a
              href="https://osfin.ch/en/"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-block text-[14px] font-medium text-muted hover:text-ink hover:underline"
            >
              osfin.ch/en/
            </a>
          </article>
          <article className="rounded-[4px] border border-line bg-mist px-6 py-6">
            <h3 className="text-[17px] font-semibold text-pine">
              Regulatory and legal information
            </h3>
            <ul className="mt-3 space-y-1 text-[15px] leading-relaxed text-ink">
              {DOCUMENT_LINKS.map((item) => (
                <li key={item}>
                  {item === "Privacy Policy" ? (
                    <a href="/privacy" className="hover:underline">
                      {item}
                    </a>
                  ) : item === "Legal disclaimer" ? (
                    <a href="/legal-notice" className="hover:underline">
                      {item}
                    </a>
                  ) : (
                    item
                  )}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Section>
    </>
  );
}
