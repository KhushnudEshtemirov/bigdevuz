import { PROJECTS } from "../data/portfolio";
import { REVEAL_BASE, revealState, useReveal } from "../hooks/useReveal";
import type { ProjectEntry } from "../types";
import { ArrowIcon } from "./ArrowIcon";
import { Reveal } from "./Reveal";

function ProjectRow({ project, index }: { project: ProjectEntry; index: number }) {
  const { ref, isVisible } = useReveal<HTMLAnchorElement>();
  const isSerif = index % 2 === 1;

  return (
    <a
      ref={ref}
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ transitionDelay: `${(index % 6) * 0.06}s` }}
      className={`group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 overflow-hidden border-b border-line px-3 py-5 hover:text-ink md:grid-cols-[64px_minmax(0,1fr)_minmax(0,300px)_48px] md:gap-6 md:px-4 md:py-[30px] before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:bg-lime before:transition-transform before:duration-500 before:ease-snap hover:before:scale-y-100 active:before:scale-y-100 ${REVEAL_BASE} ${revealState(isVisible)}`}
    >
      <span className="relative col-start-2 row-start-1 text-xs text-mute transition-colors group-hover:text-ink md:col-auto md:row-auto md:text-sm">
        {String(index + 1).padStart(2, "0")}
      </span>

      <span className="relative col-start-1 row-start-1 flex min-w-0 flex-col gap-1.5 md:col-auto md:row-auto">
        <span
          className={`text-[clamp(22px,3.6vw,48px)] [overflow-wrap:anywhere] ${
            isSerif ? "font-serif font-normal italic tracking-[-0.02em]" : "font-medium tracking-[-0.03em]"
          }`}
        >
          {project.name}
        </span>
        <span className="text-[15px] leading-snug md:text-base">{project.description}</span>
      </span>

      <span className="relative col-span-full text-[13px] text-mute transition-colors group-hover:text-ink md:col-auto md:text-[15px]">
        {project.stack.join(" · ")}
      </span>

      <ArrowIcon className="relative hidden transition-transform duration-500 ease-snap group-hover:-rotate-45 md:block" />
    </a>
  );
}

export function ProjectsSection() {
  return (
    <section id="work" className="mx-auto max-w-[1360px] px-5 pb-12 pt-[88px] md:px-10 md:pb-[120px] md:pt-40">
      <Reveal className="mb-7 flex flex-wrap items-baseline justify-between gap-6 md:mb-12">
        <h2 className="text-[52px] font-bold leading-[0.95] tracking-[-0.05em] md:text-[clamp(48px,7vw,104px)] md:tracking-[-0.045em]">
          Selected <span className="font-serif font-normal italic text-lime">work</span>
        </h2>
        <p className="text-xs uppercase tracking-[0.2em] text-mute md:text-sm">
          {String(PROJECTS.length).padStart(2, "0")} projects
        </p>
      </Reveal>

      <div className="border-t border-line">
        {PROJECTS.map((project, index) => (
          <ProjectRow key={project.name} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
