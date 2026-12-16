import { useEffect, useState } from "react";
import { contacts } from "@/lib/contacts";
import { useHome } from "@/lib/useContent";
import { LangSwitch } from "./LangSwitch";

export function SiteHeader() {
  const { menu, cta, openMenu, closeMenu: closeMenuLabel } = useHome().header;
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex min-h-12 items-center justify-end px-7 py-3 transition-colors duration-300 ${
        scrolled && !menuOpen ? "bg-paper/90 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="hidden items-center gap-6 font-display text-xs font-medium uppercase tracking-[0.08em] md:flex">
        <LangSwitch />
        <a
          href={contacts[0].href}
          target="_blank"
          rel="noreferrer"
          className="text-accent"
        >
          {cta} →
        </a>
      </div>

      {/* на телефоне язык виден сразу, рядом с меню */}
      <LangSwitch className="mr-4 md:hidden" />

      <button
        type="button"
        aria-label={openMenu}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(true)}
        className="p-2 md:hidden"
      >
        <span className="block h-0.5 w-5 bg-ink" />
        <span className="mt-1.5 block h-0.5 w-5 bg-ink" />
      </button>

      {menuOpen && (
        <div className="fixed inset-0 flex flex-col bg-paper px-7 py-3 md:hidden">
          <div className="flex items-center justify-end gap-4">
            <a
              href={contacts[0].href}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="font-display text-xs font-medium uppercase tracking-[0.08em] text-accent"
            >
              {cta} →
            </a>
            <button
              type="button"
              aria-label={closeMenuLabel}
              onClick={closeMenu}
              className="p-2 text-xl leading-none"
            >
              ✕
            </button>
          </div>

          <nav className="mt-10 flex flex-col items-end font-display text-[44px] font-semibold uppercase leading-[0.98]">
            {menu.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </nav>

          <LangSwitch className="mt-10 justify-end gap-4" />
        </div>
      )}
    </header>
  );
}
