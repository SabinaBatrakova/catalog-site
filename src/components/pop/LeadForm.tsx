import { useState } from "react";
import type { FormEvent } from "react";
import { Sticker } from "@/components/ui/Sticker";
import { useHome } from "@/lib/useContent";

type LeadFormProps = {
  button: string; // текст на кнопке
  source: string; // откуда заявка: works, shop, assistant...
};

type Status = "idle" | "sending" | "sent" | "error";

export function LeadForm({ button, source }: LeadFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [active, setActive] = useState(false);
  const t = useHome().hero.form;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // не перезагружать страницу
    setStatus("sending");

    // собираем поля формы в строку вида contact=...&source=...
    const body = new URLSearchParams();
    new FormData(event.currentTarget).forEach((value, key) => {
      if (typeof value === "string") body.append(key, value);
    });

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p className="font-hand text-[30px] font-medium leading-none text-ink">
        {t.thanks}
      </p>
    );
  }

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-3">
      <form
        name="lead"
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
        className="flex w-full flex-wrap items-end justify-center gap-x-6 gap-y-4"
      >
        <input type="hidden" name="form-name" value="lead" />
        <input type="hidden" name="source" value={source} />

        {/* ловушка для спам-ботов: человек это поле не видит */}
        <div className="hidden" aria-hidden="true">
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </div>

        {/* подпись над полем + само поле */}
        <div className="flex min-w-[220px] flex-1 flex-col gap-1 text-left">
          <label
            htmlFor={`contact-${source}`}
            className="font-lead text-[14px] text-muted"
          >
            {t.label}
          </label>
          <input
            id={`contact-${source}`}
            name="contact"
            required
            placeholder={t.placeholder}
            className="w-full border-b-[1.5px] border-ink bg-transparent pb-2 font-lead text-[18px] text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
          />
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          onMouseEnter={() => setActive(true)}
          onMouseLeave={() => setActive(false)}
          onFocus={() => setActive(true)}
          onBlur={() => setActive(false)}
          className="shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:opacity-60"
        >
          <Sticker tone="accent" shape="a" tilt="-rotate-3" active={active}>
            {status === "sending" ? t.sending : button}
          </Sticker>
        </button>
      </form>

      {status === "error" && (
        <p className="font-serif text-[14px] text-accent">
          {t.error}
        </p>
      )}
    </div>
  );
}