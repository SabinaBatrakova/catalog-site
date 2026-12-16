import { useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/home/Reveal";
import { Sticker } from "@/components/ui/Sticker";
import { contacts, email } from "@/lib/contacts";
import { localePath, useLang } from "@/lib/lang-context";
import { useHome } from "@/lib/useContent";

const year = new Date().getFullYear();

const label = "font-display text-xs font-medium uppercase tracking-[0.08em]";

function CopyIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeDasharray="2 2"
      aria-hidden="true"
    >
      <rect x="2" y="5" width="8" height="8" rx="2" />
      <rect x="6" y="2" width="8" height="8" rx="2" />
    </svg>
  );
}

export function SiteFooter() {
  const { footer: t, legal } = useHome();
  const { lang } = useLang();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // если браузер не дал скопировать — открываем почтовую программу
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <footer id="footer" className="border-t border-line px-7">
      <div className="mx-auto flex max-w-[960px] flex-col items-center py-24 text-center md:py-32">
        <Reveal className="flex flex-col items-center">
          <p className={label}>{t.eyebrow}</p>
          <h2 className="mt-3 max-w-[900px] font-display text-[44px] font-semibold uppercase leading-[0.92] md:text-[64px]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[480px] font-lead text-[18px] leading-[1.45] text-muted">
            {t.text}
          </p>
          <p className="mt-5 -rotate-2 font-hand text-[24px] font-medium leading-tight text-accent">
            {t.hand}
          </p>

          <div className="mt-8">
            <Sticker
              onClick={copyEmail}
              tone="accent"
              shape="a"
              tilt="-rotate-[6deg]"
              icon={<CopyIcon />}
            >
              {copied ? t.copied : t.copyEmail}
            </Sticker>
          </div>

          {/* сообщает экранному диктору, что почта скопирована */}
          <p aria-live="polite" className="sr-only">
            {copied ? t.copiedAnnounce : ""}
          </p>
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap justify-center gap-x-9 gap-y-4">
          {contacts.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className={`${label} border-b-[1.5px] border-ink pb-0.5 transition-colors hover:border-accent hover:text-accent`}
            >
              {c.label} ↗
            </a>
          ))}
        </Reveal>
      </div>

      {/* низ подвала: слева фирма и реквизиты, справа политика и «наверх» */}
      <div className="mx-auto flex max-w-[960px] flex-col gap-6 border-t border-line py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className={label}>
            © {year} {t.copyright}
          </p>
          <div className="mt-2 space-y-0.5 font-lead text-[12px] leading-[1.5] text-muted">
            <p>{legal.company}</p>
            <p>{legal.offer}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-6">
          <Link
            to={localePath(lang, "/privacy")}
            className={`${label} border-b-[1.5px] border-ink pb-0.5 transition-colors hover:border-accent hover:text-accent`}
          >
            {legal.privacy}
          </Link>
          <a
            href="#top"
            aria-label={t.toTop}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink transition-colors hover:border-accent hover:text-accent"
          >
            ↑
          </a>
        </div>
      </div>
    </footer>
  );
}