import { CONTACT } from "../data/portfolio";
import { Reveal } from "./Reveal";

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-line">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-7 px-5 pt-[72px] md:gap-14 md:px-10 md:pt-[140px]">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-mute md:text-sm">Have a product to build?</p>
        </Reveal>

        <Reveal>
          <a
            href={`mailto:${CONTACT.email}`}
            className="text-outline block text-[clamp(68px,13vw,200px)] font-bold leading-[0.9] tracking-[-0.055em] transition-[color,-webkit-text-stroke-color] duration-500 hover:text-lime hover:[-webkit-text-stroke-color:var(--color-lime)]"
          >
            Say hello{" "}
            <span className="font-serif font-normal italic text-lime [-webkit-text-stroke:0]">↗</span>
          </a>
        </Reveal>

        <Reveal>
          <a
            href={CONTACT.phoneHref}
            className="inline-block py-2 text-xl tracking-tight transition-colors hover:text-lime md:text-2xl"
          >
            {CONTACT.phone}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
