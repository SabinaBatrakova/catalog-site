import { useEffect, useState } from "react";
import { contacts } from "@/lib/contacts";

const menuItems = [
  { label: "Работы", href: "#works" },
  { label: "Обо мне", href: "#about" },
];

export function SiteHeader() {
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
        scrolled ? "bg-paper/90 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="hidden items-center gap-6 font-display text-xs font-medium uppercase tracking-[0.08em] md:flex">
        <span>RU · EN · SR</span>
        <a
          href={contacts[0].href}
          target="_blank"
          rel="noreferrer"
          className="text-accent"
        >
          Написать →
        </a>
      </div>

      <button
        type="button"
        aria-label="Открыть меню"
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
              Написать →
            </a>
            <button
              type="button"
              aria-label="Закрыть меню"
              onClick={closeMenu}
              className="p-2 text-xl leading-none"
            >
              ✕
            </button>
          </div>

          <nav className="mt-10 flex flex-col items-end font-display text-[44px] font-semibold uppercase leading-[0.98]">
            {menuItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <a
              href={contacts[0].href}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              Написать
            </a>
          </nav>

          <div className="mt-10 flex justify-end gap-4 font-display text-xs font-medium uppercase tracking-[0.08em]">
            <span>RU</span>
            <span className="text-muted">EN</span>
            <span className="text-muted">SR</span>
          </div>
        </div>
      )}
    </header>
  );
}