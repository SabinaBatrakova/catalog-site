import { useEffect } from "react";
import { Link } from "react-router-dom";
import { LangSwitch } from "@/components/home/LangSwitch";
import { PRIVACY_EMAIL } from "@/content/privacy";
import { localePath, useLang } from "@/lib/lang-context";
import { useHome, usePrivacy } from "@/lib/useContent";
import { useSeo } from "@/lib/useSeo";

const label = "font-display text-xs font-medium uppercase tracking-[0.08em]";

// почта внутри текста становится ссылкой
function WithEmail({ text }: { text: string }) {
  const parts = text.split(PRIVACY_EMAIL);
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && (
            <a
              href={`mailto:${PRIVACY_EMAIL}`}
              className="border-b border-ink transition-colors hover:border-accent hover:text-accent"
            >
              {PRIVACY_EMAIL}
            </a>
          )}
        </span>
      ))}
    </>
  );
}

export function Privacy() {
  const t = usePrivacy();
  const { legal, footer } = useHome();

  const { lang } = useLang();

  useSeo({ title: t.seoTitle, description: t.intro, path: "/privacy" });

  // прокрутка в начало
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="flex items-center justify-between border-b border-line px-6 py-5 md:px-10">
        <Link
          to={localePath(lang, "/")}
          className={`${label} transition-colors hover:text-accent`}
        >
          ← {t.back}
        </Link>
        <LangSwitch />
      </header>

      <main className="mx-auto max-w-[720px] px-6 py-16 md:py-24">
        <h1 className="font-display text-[7.6vw] font-semibold uppercase leading-[1.05] md:text-[56px]">
          {t.title}
        </h1>
        <p className={`${label} mt-4 text-muted`}>{t.updated}</p>
        <p className="mt-8 font-lead text-[18px] leading-[1.55] text-muted">
          {t.intro}
        </p>

        <div className="mt-12 space-y-10">
          {t.sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-[22px] font-medium uppercase leading-tight">
                {section.title}
              </h2>
              <div className="mt-3 space-y-3 font-serif text-[16px] leading-[1.6] text-ink/85">
                {section.paragraphs?.map((p) => (
                  <p key={p}>
                    <WithEmail text={p} />
                  </p>
                ))}
                {section.items && (
                  <ul className="space-y-1.5">
                    {section.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.after?.map((p) => (
                  <p key={p}>
                    <WithEmail text={p} />
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <footer className="border-t border-line px-6 py-8 md:px-10">
        <div className="mx-auto max-w-[720px]">
          <p className={label}>
            © {new Date().getFullYear()} {footer.copyright}
          </p>
          <p className="mt-2 font-lead text-[12px] leading-[1.5] text-muted">
            {legal.company}
          </p>
        </div>
      </footer>
    </div>
  );
}