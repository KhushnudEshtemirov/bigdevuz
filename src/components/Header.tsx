import { useEffect, useState } from "react";

import { NAV_LINKS, PROFILE } from "../data/portfolio";
import { useScrolled } from "../hooks/useScrolled";

const SHEET_CLOSED = "[clip-path:circle(0%_at_calc(100%_-_44px)_44px)] invisible";
const SHEET_OPEN = "[clip-path:circle(150%_at_calc(100%_-_44px)_44px)] visible";

export function Header() {
  const isScrolled = useScrolled();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Lock page scroll and listen for Escape while the mobile menu is open.
  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => desktop.matches && setIsMenuOpen(false);

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [isMenuOpen]);

  const headerSurface =
    isScrolled && !isMenuOpen ? "bg-ink/70 backdrop-blur-md" : "bg-transparent";

  return (
    <>
      <header className={`sticky top-0 z-50 transition-colors duration-500 ${headerSurface}`}>
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-5 px-5 py-4 md:px-10 md:py-5">
          <a
            href="#top"
            className={`flex items-center gap-3 text-base font-bold tracking-tight transition-colors md:text-lg ${
              isMenuOpen ? "text-ink hover:text-ink" : "hover:text-lime"
            }`}
          >
            <span
              className={`grid size-9 place-items-center rounded-full font-serif text-[22px] font-normal italic md:size-10 md:text-2xl ${
                isMenuOpen ? "bg-ink text-lime" : "bg-lime text-ink"
              }`}
            >
              K
            </span>
            <span>
              {PROFILE.firstName}
              <span className="hidden md:inline"> {PROFILE.fullName.split(" ")[1]}</span>
            </span>
          </a>

          <nav aria-label="Main" className="hidden items-center gap-1 text-[15px] md:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="px-4 py-3 transition-colors hover:text-lime">
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="group ml-2 inline-flex items-center gap-2.5 rounded-full border border-line px-5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime hover:bg-lime hover:text-ink"
            >
              <span className="size-2 animate-pulse-ring rounded-full bg-lime group-hover:bg-ink" />
              Get in touch
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className={`relative grid size-12 cursor-pointer place-items-center rounded-full border transition-colors duration-300 md:hidden ${
              isMenuOpen ? "border-ink bg-ink text-lime" : "border-line text-paper"
            }`}
          >
            <span
              className={`absolute left-3.5 right-3.5 h-[1.8px] rounded-full bg-current transition-transform duration-500 ease-snap ${
                isMenuOpen ? "rotate-45" : "-translate-y-1"
              }`}
            />
            <span
              className={`absolute left-3.5 h-[1.8px] rounded-full bg-current transition-all duration-500 ease-snap ${
                isMenuOpen ? "right-3.5 -rotate-45" : "right-5 translate-y-1"
              }`}
            />
          </button>
        </div>
      </header>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`fixed inset-0 z-40 flex flex-col gap-1 bg-lime px-6 pb-10 pt-[120px] text-ink transition-[clip-path] duration-700 ease-snap md:hidden ${
          isMenuOpen ? SHEET_OPEN : SHEET_CLOSED
        }`}
      >
        {[...NAV_LINKS, { href: "#contact", label: "Say hello ↗" }].map((link, index) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setIsMenuOpen(false)}
            style={{ transitionDelay: isMenuOpen ? `${index * 0.06}s` : "0s" }}
            className={`py-1 text-[clamp(44px,14vw,64px)] tracking-[-0.045em] text-ink transition-all duration-500 ease-out-expo ${
              link.href === "#contact" ? "font-serif font-normal italic" : "font-bold"
            } ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
          >
            {link.label}
          </a>
        ))}
        <small className="mt-auto text-[15px]">
          {PROFILE.role} · {PROFILE.location.split(",")[0]}
        </small>
      </nav>
    </>
  );
}
