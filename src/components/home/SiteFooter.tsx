import { useState } from "react";
import { Reveal } from "@/components/home/Reveal";
import { Sticker } from "@/components/ui/Sticker";
import { contacts, email } from "@/lib/contacts";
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
  const t = useHome().footer;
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

      <div className="mx-auto flex max-w-[960px] items-center justify-between border-t border-line py-8">
        <span className={label}>
          © {year} {t.copyright}
        </span>
        <a
          href="#top"
          aria-label={t.toTop}
          className="flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-ink transition-colors hover:border-accent hover:text-accent"
        >
          ↑
        </a>
      </div>
    </footer>
  );
}