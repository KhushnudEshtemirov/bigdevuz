import { PROFILE } from "../data/portfolio";
import { ArrowIcon } from "./ArrowIcon";

export function Hero() {
  const letters = [...PROFILE.firstName];

  return (
    <section className="relative mx-auto max-w-[1360px] px-5 pb-14 pt-10 md:px-10 md:pb-24 md:pt-16">
      {/* Decorative orbit, floating blob and spinning square */}
      <svg
        viewBox="0 0 600 600"
        aria-hidden="true"
        className="pointer-events-none absolute -right-[140px] -top-20 aspect-square w-[380px] animate-[spin_60s_linear_infinite] opacity-50 md:-right-20 md:-top-[120px] md:w-[min(620px,95vw)]"
      >
        <circle cx="300" cy="300" r="290" fill="none" stroke="#3A3832" />
        <circle cx="300" cy="300" r="200" fill="none" stroke="#3A3832" strokeDasharray="4 10" />
        <circle cx="300" cy="10" r="7" fill="#D4FF3A" />
        <circle cx="100" cy="300" r="4" fill="#F2EDE4" />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-7 top-[200px] size-16 animate-float rounded-full bg-lime mix-blend-difference md:right-[18%] md:top-[300px] md:size-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[60px] hidden size-14 animate-[spin_14s_linear_infinite] border-[1.5px] border-paper md:block"
      />

      <p className="relative animate-fade-up text-xs uppercase tracking-[0.2em] text-mute [animation-delay:.1s] md:text-sm">
        {PROFILE.role} — {PROFILE.location}
      </p>

      <h1
        aria-label={`${PROFILE.firstName} ${PROFILE.tagline.join("")}`}
        className="relative mt-7 text-[20vw] font-bold leading-[0.86] tracking-[-0.055em] md:text-[clamp(56px,15vw,232px)]"
      >
        <span aria-hidden="true" className="block overflow-hidden whitespace-nowrap pb-[0.04em]">
          {letters.map((letter, index) => (
            <span
              key={index}
              className="inline-block animate-rise"
              style={{ animationDelay: `${0.05 + index * 0.05}s` }}
            >
              {letter}
            </span>
          ))}
        </span>
        <span
          aria-hidden="true"
          className="block overflow-hidden pl-[0.3em] font-serif text-[0.82em] font-normal italic tracking-[-0.03em] text-lime md:pl-[0.5em]"
        >
          {PROFILE.tagline.map((word, index) => (
            <span
              key={word}
              className="inline-block animate-rise whitespace-pre"
              style={{ animationDelay: `${0.5 + index * 0.12}s` }}
            >
              {word}
            </span>
          ))}
        </span>
      </h1>

      <div className="relative mt-8 flex flex-wrap items-center justify-between gap-6 md:mt-16 md:items-end md:gap-10">
        <p className="m-0 max-w-[540px] animate-fade-up text-[17px] leading-relaxed text-soft [animation-delay:1s] md:text-xl">
          {PROFILE.intro}
        </p>

        <a
          href="#work"
          aria-label="Scroll to work"
          className="relative grid size-24 shrink-0 place-items-center md:size-[148px]"
        >
          <svg
            viewBox="0 0 148 148"
            aria-hidden="true"
            className="absolute inset-0 size-full animate-[spin_18s_linear_infinite]"
          >
            <defs>
              <path id="hero-ring" d="M74,74 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
            </defs>
            <text className="fill-paper text-[13px] uppercase tracking-[0.3em] md:text-[11.5px] md:tracking-[0.32em]">
              <textPath href="#hero-ring">Scroll to explore • Scroll to explore •</textPath>
            </text>
          </svg>
          <ArrowIcon direction="down" size={28} className="animate-bob text-lime" />
        </a>
      </div>
    </section>
  );
}
