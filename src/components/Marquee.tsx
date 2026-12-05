import { Fragment } from "react";

import { MARQUEE_WORDS } from "../data/portfolio";

export function Marquee() {
  // Rendered twice so the -50% loop is seamless.
  const loop = [...MARQUEE_WORDS, ...MARQUEE_WORDS];

  return (
    <div
      aria-hidden="true"
      className="group -mx-5 mt-2 -rotate-3 overflow-hidden whitespace-nowrap bg-lime py-3.5 text-ink md:-mx-10 md:mt-6 md:-rotate-[2.5deg] md:py-[22px]"
    >
      <div className="inline-flex animate-marquee items-center gap-6 pr-6 text-[clamp(32px,4vw,56px)] font-bold tracking-[-0.03em] group-hover:[animation-play-state:paused] md:gap-12 md:pr-12">
        {loop.map((word, index) => (
          <Fragment key={index}>
            <span>{word}</span>
            <span className="font-serif">✺</span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
