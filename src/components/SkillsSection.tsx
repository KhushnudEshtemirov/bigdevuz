import { EDUCATION, SKILL_GROUPS } from "../data/portfolio";
import { useCountUp } from "../hooks/useCountUp";
import { REVEAL_BASE, revealState, useReveal } from "../hooks/useReveal";
import type { SkillLevel } from "../types";
import { Reveal } from "./Reveal";

const CHIP_STYLES: Record<SkillLevel, string> = {
  proficient: "bg-lime text-ink",
  competent: "border border-paper hover:bg-paper hover:text-ink",
  familiar: "border border-dashed border-faint text-soft",
};

const LEVEL_LABELS: Record<SkillLevel, string> = {
  proficient: "Proficient",
  competent: "Competent",
  familiar: "Familiar",
};

function EducationCard() {
  const { ref, isVisible } = useReveal<HTMLElement>(0.6);
  const gpa = useCountUp(EDUCATION.gpa, isVisible);

  return (
    <aside
      ref={ref}
      className={`relative flex min-w-0 flex-[1_1_360px] flex-col justify-center gap-2.5 overflow-hidden rounded-3xl border border-line px-6 py-7 md:gap-5 md:rounded-[28px] md:px-10 md:py-12 ${REVEAL_BASE} ${revealState(isVisible)}`}
    >
      <div
        aria-hidden="true"
        className="absolute -right-[50px] -top-[50px] size-[140px] animate-[spin_24s_linear_infinite] rounded-full border border-dashed border-lime md:-right-[60px] md:-top-[60px] md:size-[200px]"
      />
      <span className="text-xs uppercase tracking-[0.18em] text-mute md:text-[13px]">Education</span>
      <span className="font-serif text-[30px] leading-[1.05] italic md:text-[40px]">{EDUCATION.degree}</span>
      <span className="text-[15px] text-soft md:text-[17px]">
        {EDUCATION.school} · {EDUCATION.years}
      </span>
      <span className="mt-2 flex items-baseline gap-2.5">
        <b className="text-5xl font-bold tracking-[-0.05em] text-lime tabular-nums md:text-[64px]">{gpa.toFixed(2)}</b>
        <span className="text-sm text-mute md:text-[15px]">/ {EDUCATION.gpaScale} GPA</span>
      </span>
    </aside>
  );
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto flex max-w-[1360px] flex-wrap gap-8 px-5 pb-16 pt-12 md:gap-[72px] md:px-10 md:pb-[140px] md:pt-20"
    >
      <div className="flex min-w-0 flex-[2_1_560px] flex-col gap-6 md:gap-9">
        <Reveal>
          <h2 className="text-[52px] font-bold leading-[0.95] tracking-[-0.05em] md:text-[clamp(48px,6vw,88px)] md:tracking-[-0.045em]">
            The <span className="font-serif font-normal italic text-lime">toolkit</span>
          </h2>
        </Reveal>

        {SKILL_GROUPS.map((group) => (
          <Reveal key={group.level} className="flex flex-col gap-3.5">
            <h3 className="text-[13px] font-medium uppercase tracking-[0.18em] text-mute">
              {LEVEL_LABELS[group.level]}
            </h3>
            <ul className="flex flex-wrap gap-2 text-[15px] md:gap-2.5 md:text-lg">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className={`rounded-full px-4 py-2.5 transition-all duration-300 ease-out-expo hover:-translate-y-1 hover:-rotate-2 md:px-5 md:py-3 ${CHIP_STYLES[group.level]}`}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <EducationCard />
    </section>
  );
}
