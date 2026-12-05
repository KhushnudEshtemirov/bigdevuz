import { PROFILE, SOCIAL_LINKS } from "../data/portfolio";

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1360px] px-5 pb-8 pt-7 md:px-10 md:pb-12 md:pt-14">
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-[13px] md:gap-6 md:pt-8 md:text-[15px]">
        <span className="text-mute" suppressHydrationWarning>
          © {new Date().getFullYear()} {PROFILE.fullName}
        </span>

        <nav
          aria-label="Social links"
          className="order-first grid w-full grid-cols-2 gap-2 md:order-none md:flex md:w-auto md:flex-wrap"
        >
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="rounded-full border border-line py-3.5 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-lime hover:bg-lime hover:text-ink md:px-5 md:py-3"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#top" className="py-3 transition-colors hover:text-lime">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
