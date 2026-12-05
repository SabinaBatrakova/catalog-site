import { useEffect, useRef, useState, type ReactNode } from "react";

// Экраны для планшета в блоке «Не только сайт» (02–04 в «Стоимости»).
// Каждый экран нарисован в макете 520 × 350 px, а Fit растягивает его
// на весь экран планшета — какого бы размера ни был планшет.
// Все данные здесь — демонстрационные (кофейня Vela).

const DESIGN_W = 520;
const DESIGN_H = 350;

function Fit({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // следим за размером экрана и подбираем масштаб макета
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setScale(Math.min(width / DESIGN_W, height / DESIGN_H));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="absolute inset-0 flex items-center justify-center overflow-hidden"
    >
      <div
        className="relative shrink-0"
        style={{
          width: DESIGN_W,
          height: DESIGN_H,
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

// ---------- 02 · Веб-приложение: дашборд кофейни ----------

const KPIS = [
  { label: "Заказы", value: "128", delta: "+12%" },
  { label: "Выручка", value: "3 120 €", delta: "+8%" },
  { label: "Средний чек", value: "24 €", delta: "+3%" },
];

const DAYS = [
  { day: "Пн", value: 42 },
  { day: "Вт", value: 55 },
  { day: "Ср", value: 38 },
  { day: "Чт", value: 68 },
  { day: "Пт", value: 74 },
  { day: "Сб", value: 100 },
  { day: "Вс", value: 82 },
];

const CHANNELS = [
  { name: "Сайт", share: 46, color: "#8e1b4a" },
  { name: "Instagram", share: 28, color: "#c8915a" },
  { name: "Telegram", share: 18, color: "#6c92a0" },
  { name: "Звонок", share: 8, color: "#d4d4d4" },
];

const ORDERS = [
  {
    time: "10:42",
    item: "Эфиопия, 250 г",
    channel: "Сайт",
    sum: "14 €",
    status: "Новый",
  },
  {
    time: "10:15",
    item: "Мастер-класс × 2",
    channel: "Telegram",
    sum: "50 €",
    status: "Оплачен",
  },
  {
    time: "09:58",
    item: "Колумбия, 1 кг",
    channel: "Instagram",
    sum: "38 €",
    status: "Готов",
  },
];

// conic-gradient для «бублика»: каждый канал — свой сектор
const donut = (() => {
  let from = 0;
  const parts = CHANNELS.map((c) => {
    const part = `${c.color} ${from}% ${from + c.share}%`;
    from += c.share;
    return part;
  });
  return `conic-gradient(${parts.join(", ")})`;
})();

const card = "rounded-lg border border-[#ebe4da] bg-paper px-2.5 py-2";
const cardTitle =
  "text-[8px] font-semibold uppercase tracking-[0.08em] text-muted";

export function DashboardPreview() {
  return (
    <Fit>
      <div className="absolute inset-0 flex flex-col gap-1.5 p-2.5 font-inter text-ink">
        <div className="flex items-baseline justify-between px-0.5">
          <p className="text-[13px]">
            <b className="font-semibold">Vela</b> · эта неделя
          </p>
          <p className="text-[9px] text-muted">демо-данные</p>
        </div>

        {/* показатели */}
        <div className="grid grid-cols-3 gap-1.5">
          {KPIS.map((k) => (
            <div key={k.label} className={card}>
              <p className={cardTitle}>{k.label}</p>
              <p className="mt-0.5 flex items-baseline gap-1.5 text-[16px] font-semibold leading-none">
                {k.value}
                <span className="text-[9px] font-medium text-[#3f7d5a]">
                  ↑ {k.delta}
                </span>
              </p>
            </div>
          ))}
        </div>

        {/* заказы по дням + каналы */}
        <div className="grid min-h-0 flex-1 grid-cols-[1.6fr_1fr] gap-1.5">
          <div className={`${card} flex min-h-0 flex-col`}>
            <p className={cardTitle}>Заказы по дням</p>
            <div className="mt-1.5 flex min-h-0 flex-1 items-end justify-between px-1">
              {DAYS.map(({ day, value }) => (
                <div
                  key={day}
                  className="flex h-full flex-col items-center justify-end gap-1"
                >
                  <div
                    className={`w-[16px] rounded-full ${
                      value === 100 ? "bg-accent" : "bg-[#e3d6c6]"
                    }`}
                    style={{ height: `${value}%` }}
                  />
                  <span className="text-[8px] text-muted">{day}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={`${card} flex items-center gap-2.5`}>
            <div
              aria-hidden="true"
              className="relative h-[52px] w-[52px] shrink-0 rounded-full"
              style={{ background: donut }}
            >
              <div className="absolute inset-[11px] rounded-full bg-paper" />
            </div>
            <ul className="flex min-w-0 flex-1 flex-col gap-0.5 text-[9px]">
              {CHANNELS.map((c) => (
                <li key={c.name} className="flex items-center gap-1">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: c.color }}
                  />
                  {c.name}
                  <span className="ml-auto text-muted">{c.share}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* последние заказы */}
        <div className={card}>
          <p className={cardTitle}>Последние заказы</p>
          <ul className="mt-1 text-[9px]">
            {ORDERS.map((o) => (
              <li
                key={o.time}
                className="grid grid-cols-[34px_1fr_60px_34px_52px] items-center border-t border-[#f1ebe3] py-1 first:border-t-0"
              >
                <span className="text-muted">{o.time}</span>
                <span className="truncate">{o.item}</span>
                <span className="text-muted">{o.channel}</span>
                <span className="text-right font-medium">{o.sum}</span>
                <span className="justify-self-end rounded-full bg-[#f3eee8] px-1.5 py-px text-[8px]">
                  {o.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Fit>
  );
}

// ---------- 03 · AI-контент: ролик Kling + кадры ----------

// кадры ролика кофемашины (сделан в Kling): 61 кадр
const FRAMES = Array.from(
  { length: 61 },
  (_, i) => `/coffee/v4/mobile/frame-${String(i + 1).padStart(3, "0")}.webp`,
);
const STILLS = [FRAMES[0], FRAMES[30], FRAMES[60]];

export function MediaPreview() {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    // «проигрываем» ролик по кадрам, по кругу
    const timer = setInterval(
      () => setFrame((n) => (n + 1) % FRAMES.length),
      120,
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <Fit>
      <div className="absolute inset-0 flex gap-3 bg-[#f7f3ee] p-4 font-inter text-ink">
        {/* ролик */}
        <div className="relative flex flex-1 flex-col overflow-hidden rounded-xl bg-paper shadow-sm">
          <img
            src={FRAMES[frame]}
            alt=""
            className="h-full w-full object-contain"
          />
          <span className="absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-paper">
            ▶ AI-видео · Kling
          </span>
          {/* полоска прогресса */}
          <span className="absolute inset-x-3 bottom-3 h-[3px] overflow-hidden rounded-full bg-[#ebe4da]">
            <span
              className="block h-full bg-accent"
              style={{ width: `${((frame + 1) / FRAMES.length) * 100}%` }}
            />
          </span>
        </div>

        {/* изображения */}
        <div className="flex w-[130px] flex-col gap-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-steel">
            Изображения
          </p>
          {STILLS.map((src, i) => (
            <div
              key={src}
              className="relative flex-1 overflow-hidden rounded-lg bg-paper shadow-sm"
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
              <span className="absolute bottom-1 right-1.5 text-[9px] text-muted">
                {i + 1} / 5
              </span>
            </div>
          ))}
        </div>
      </div>
    </Fit>
  );
}

// ---------- 04 · Техническая настройка: запуск сайта ----------

const DEPLOY_STEPS = [
  { title: "Домен подключён", detail: "vela-coffee.me" },
  { title: "DNS настроен", detail: "A и CNAME записи" },
  { title: "SSL-сертификат", detail: "https включён" },
  { title: "Сборка и публикация", detail: "автоматически из Git" },
  { title: "Проверка доступности", detail: "сайт открывается" },
];

const LOG = [
  "$ git push",
  "→ сборка проекта…",
  "✓ build — 2.1 s",
  "→ публикация…",
  "✓ vela-coffee.me",
];

export function DeployPreview() {
  const [done, setDone] = useState(0);

  useEffect(() => {
    // шаги отмечаются по очереди, потом всё начинается сначала
    const timer = setInterval(
      () => setDone((n) => (n >= DEPLOY_STEPS.length + 2 ? 0 : n + 1)),
      700,
    );
    return () => clearInterval(timer);
  }, []);

  const ready = done >= DEPLOY_STEPS.length;

  return (
    <Fit>
      <div className="absolute inset-0 flex flex-col bg-[#f7f3ee] p-4 font-inter text-ink">
        {/* адресная строка */}
        <div className="flex items-center gap-2 rounded-lg bg-paper px-3 py-2 text-[11px] shadow-sm">
          <span className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-[#e5ddd2]" />
            <span className="h-2 w-2 rounded-full bg-[#e5ddd2]" />
            <span className="h-2 w-2 rounded-full bg-[#e5ddd2]" />
          </span>
          <span className="ml-2 text-muted">🔒 https://</span>
          <span className="font-semibold">vela-coffee.me</span>
          <span
            className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors duration-500 ${
              ready ? "bg-[#dcf3e3] text-[#1f7a3d]" : "bg-[#f3eee8] text-muted"
            }`}
          >
            {ready ? "Сайт опубликован" : "Запуск…"}
          </span>
        </div>

        <div className="mt-3 flex flex-1 gap-3">
          {/* чек-лист */}
          <ul className="flex flex-1 flex-col justify-between rounded-xl bg-paper p-3 shadow-sm">
            {DEPLOY_STEPS.map((step, i) => {
              const ok = i < done;
              return (
                <li key={step.title} className="flex items-center gap-2.5">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] transition-colors duration-300 ${
                      ok
                        ? "bg-accent text-paper"
                        : "border border-[#e5ddd2] text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  <span className="text-[12px] leading-tight">
                    <span className={ok ? "font-semibold" : "text-muted"}>
                      {step.title}
                    </span>
                    <span className="block text-[10px] text-muted">
                      {step.detail}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>

          {/* лог публикации */}
          <div className="flex w-[190px] flex-col gap-1.5 rounded-xl bg-ink p-3 font-mono text-[10px] leading-snug text-paper/80">
            {LOG.slice(0, Math.min(done + 1, LOG.length)).map((line) => (
              <p
                key={line}
                className={line.startsWith("✓") ? "text-[#86efac]" : ""}
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </Fit>
  );
}
