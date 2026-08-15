"use client";

import { useMemo, useState } from "react";

const FILTERS = ["All", "Articles", "News", "Conferences"] as const;

type Filter = (typeof FILTERS)[number];
type CardType = "ARTICLE" | "NEWS" | "CONFERENCE";

const CARDS: { type: CardType; title: string }[] = [
  { type: "ARTICLE", title: "[Article title]" },
  { type: "NEWS", title: "[News title]" },
  { type: "CONFERENCE", title: "[Conference title]" },
  { type: "ARTICLE", title: "[Article title]" },
  { type: "NEWS", title: "[News title]" },
  { type: "CONFERENCE", title: "[Conference title]" },
  { type: "ARTICLE", title: "[Article title]" },
  { type: "NEWS", title: "[News title]" },
];

function matchesFilter(type: CardType, filter: Filter) {
  if (filter === "All") return true;
  if (filter === "Articles") return type === "ARTICLE";
  if (filter === "News") return type === "NEWS";
  return type === "CONFERENCE";
}

export function NewsfeedLibrary() {
  const [filter, setFilter] = useState<Filter>("All");
  const cards = useMemo(
    () => CARDS.filter((card) => matchesFilter(card.type, filter)),
    [filter],
  );

  return (
    <div>
      <h1 className="text-[42px] font-semibold leading-normal text-ink lg:text-[64px]">
        Newsfeed
      </h1>
      <p className="mt-4 text-[20px] leading-normal text-muted lg:text-[25px]">
        [Text needed]
      </p>

      <div className="mt-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Newsfeed filters">
        {FILTERS.map((item) => {
          const selected = item === filter;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setFilter(item)}
              className={`h-[46px] rounded-full border px-5 text-[16px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                selected
                  ? "border-pine bg-pine text-white"
                  : "border-line bg-canvas text-ink hover:border-pine"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-[13px] font-medium text-note">
        [Newsfeed materials needed]
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card, index) => (
          <article
            key={`${card.type}-${index}`}
            className="overflow-hidden border border-line bg-canvas"
          >
            <div className="flex h-[152px] items-start bg-mist px-6 py-6">
              <p className="text-[15px] font-medium text-muted">IMAGE</p>
            </div>
            <div className="px-6 py-6">
              <p className="text-[14px] font-semibold tracking-[0.04em] text-pine">
                {card.type}
              </p>
              <h2 className="mt-3 text-[24px] font-medium leading-normal text-ink">
                {card.title}
              </h2>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
