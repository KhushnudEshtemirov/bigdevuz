import { EXPERIENCE } from "../data/portfolio";
import { REVEAL_BASE, revealState, useReveal } from "../hooks/useReveal";
import { useScrollProgress } from "../hooks/useScrollProgress";
import type { ExperienceEntry } from "../types";
import { Reveal } from "./Reveal";

function JobItem({ job, index }: { job: ExperienceEntry; index: number }) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${index * 0.06}s` }}
      className={`group relative flex flex-col gap-1.5 pb-7 md:grid md:grid-cols-[minmax(0,260px)_minmax(0,1fr)] md:gap-8 md:border-b md:border-line md:px-6 md:py-8 md:last:border-b-0 md:hover:bg-ink-raised ${REVEAL_BASE} ${revealState(isVisible)}`}
    >
      {job.isCurrent ? (
        <span
          aria-hidden="true"
          className="absolute -left-[31px] top-0.5 size-4 animate-pulse-ring rounded-full bg-lime md:-left-[39px] md:top-[42px]"
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute -left-[29px] top-1 size-3 rounded-full border-2 border-lime bg-ink md:-left-[37px] md:top-11"
        />
      )}

      <div className="flex flex-col gap-1.5">
        <span
          className={`text-[13px] font-medium uppercase tracking-[0.08em] transition-colors duration-500 md:text-[30px] md:font-bold md:normal-case md:tracking-[-0.03em] md:text-paper md:group-hover:text-lime ${
            job.isCurrent ? "text-lime" : "text-mute"
          }`}
        >
          {job.yearLabel}
        </span>
        <span className="hidden text-sm text-mute md:block">
          {job.period} · {job.city}
        </span>
      </div>

      <div className="flex flex-col gap-1.5 md:gap-2.5">
        <h3 className="text-[21px] font-medium tracking-[-0.02em] md:text-[26px]">
          {job.role} <span className="font-serif font-normal italic text-mute">at</span> {job.company}
        </h3>
        <p className="text-[15px] leading-normal text-soft md:text-[17px] md:leading-relaxed">{job.description}</p>
      </div>
    </article>
  );
}

export function ExperienceSection() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();

  return (
    <section id="experience" className="mx-auto max-w-[1360px] px-5 py-12 md:px-10 md:pb-[120px] md:pt-20">
      <Reveal className="mb-8 md:mb-14">
        <h2 className="text-[52px] font-bold leading-[0.95] tracking-[-0.05em] md:text-[clamp(48px,7vw,104px)] md:tracking-[-0.045em]">
          Five teams, <span className="font-serif font-normal italic text-lime">one craft</span>
        </h2>
      </Reveal>

      <div ref={ref} className="relative pl-6 md:pl-8">
        <div aria-hidden="true" className="absolute bottom-2 left-0 top-2 w-0.5 bg-line">
          <i
            className="absolute inset-0 origin-top bg-lime transition-transform duration-200 ease-linear"
            style={{ transform: `scaleY(${progress})` }}
          />
        </div>

        {EXPERIENCE.map((job, index) => (
          <JobItem key={job.company} job={job} index={index} />
        ))}
      </div>
    </section>
  );
}
