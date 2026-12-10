import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLang, type Lang } from "@/lib/lang-context";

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

// Тексты превью на трёх языках. Цифры и цвета — общие, ниже.
type PreviewText = {
  week: string;
  demoData: string;
  kpis: [string, string, string];
  days: [string, string, string, string, string, string, string];
  ordersByDay: string;
  lastOrders: string;
  channelSite: string;
  channelCall: string;
  orders: [string, string, string];
  statuses: [string, string, string];
  aiVideo: string;
  images: string;
  deploySteps: [string, string][];
  log: [string, string];
  published: string;
  launching: string;
};

const TEXT: Record<Lang, PreviewText> = {
  ru: {
    week: "эта неделя",
    demoData: "демо-данные",
    kpis: ["Заказы", "Выручка", "Средний чек"],
    days: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
    ordersByDay: "Заказы по дням",
    lastOrders: "Последние заказы",
    channelSite: "Сайт",
    channelCall: "Звонок",
    orders: ["Эфиопия, 250 г", "Мастер-класс × 2", "Колумбия, 1 кг"],
    statuses: ["Новый", "Оплачен", "Готов"],
    aiVideo: "AI-видео",
    images: "Изображения",
    deploySteps: [
      ["Домен подключён", "vela-coffee.me"],
      ["DNS настроен", "A и CNAME записи"],
      ["SSL-сертификат", "https включён"],
      ["Сборка и публикация", "автоматически из Git"],
      ["Проверка доступности", "сайт открывается"],
    ],
    log: ["сборка проекта…", "публикация…"],
    published: "Сайт опубликован",
    launching: "Запуск…",
  },
  en: {
    week: "this week",
    demoData: "demo data",
    kpis: ["Orders", "Revenue", "Average order"],
    days: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
    ordersByDay: "Orders by day",
    lastOrders: "Latest orders",
    channelSite: "Website",
    channelCall: "Phone",
    orders: ["Ethiopia, 250 g", "Workshop × 2", "Colombia, 1 kg"],
    statuses: ["New", "Paid", "Ready"],
    aiVideo: "AI video",
    images: "Images",
    deploySteps: [
      ["Domain connected", "vela-coffee.me"],
      ["DNS configured", "A and CNAME records"],
      ["SSL certificate", "https enabled"],
      ["Build and publish", "automatically from Git"],
      ["Availability check", "site is live"],
    ],
    log: ["building project…", "publishing…"],
    published: "Site published",
    launching: "Launching…",
  },
  sr: {
    week: "ove sedmice",
    demoData: "demo podaci",
    kpis: ["Narudžbe", "Prihod", "Prosječan račun"],
    days: ["Po", "Ut", "Sr", "Če", "Pe", "Su", "Ne"],
    ordersByDay: "Narudžbe po danima",
    lastOrders: "Posljednje narudžbe",
    channelSite: "Sajt",
    channelCall: "Poziv",
    orders: ["Etiopija, 250 g", "Radionica × 2", "Kolumbija, 1 kg"],
    statuses: ["Nova", "Plaćena", "Spremna"],
    aiVideo: "AI video",
    images: "Slike",
    deploySteps: [
      ["Domen povezan", "vela-coffee.me"],
      ["DNS podešen", "A i CNAME zapisi"],
      ["SSL sertifikat", "https uključen"],
      ["Izrada i objava", "automatski iz Git-a"],
      ["Provjera dostupnosti", "sajt se otvara"],
    ],
    log: ["izrada projekta…", "objava…"],
    published: "Sajt objavljen",
    launching: "Pokretanje…",
  },
};

function useText() {
  const { lang } = useLang();
  return TEXT[lang];
}

const KPIS = [
  { value: "128", delta: "+12%" },
  { value: "3 120 €", delta: "+8%" },
  { value: "24 €", delta: "+3%" },
];

const DAY_VALUES = [42, 55, 38, 68, 74, 100, 82];

// name: «site» и «call» переводятся, остальные — названия сервисов
const CHANNELS = [
  { id: "site", name: "", share: 46, color: "#8e1b4a" },
  { id: "instagram", name: "Instagram", share: 28, color: "#c8915a" },
  { id: "telegram", name: "Telegram", share: 18, color: "#6c92a0" },
  { id: "call", name: "", share: 8, color: "#d4d4d4" },
];

const ORDERS = [
  { time: "10:42", channel: "site", sum: "14 €" },
  { time: "10:15", channel: "telegram", sum: "50 €" },
  { time: "09:58", channel: "instagram", sum: "38 €" },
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
  const text = useText();

  // название канала на текущем языке
  const channelName = (id: string) => {
    if (id === "site") return text.channelSite;
    if (id === "call") return text.channelCall;
    return CHANNELS.find((c) => c.id === id)?.name ?? id;
  };

  return (
    <Fit>
      <div className="absolute inset-0 flex flex-col gap-1.5 p-2.5 font-inter text-ink">
        <div className="flex items-baseline justify-between px-0.5">
          <p className="text-[13px]">
            <b className="font-semibold">Vela</b> · {text.week}
          </p>
          <p className="text-[9px] text-muted">{text.demoData}</p>
        </div>

        {/* показатели */}
        <div className="grid grid-cols-3 gap-1.5">
          {KPIS.map((k, i) => (
            <div key={k.value} className={card}>
              <p className={cardTitle}>{text.kpis[i]}</p>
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
            <p className={cardTitle}>{text.ordersByDay}</p>
            <div className="mt-1.5 flex min-h-0 flex-1 items-end justify-between px-1">
              {DAY_VALUES.map((value, i) => (
                <div
                  key={text.days[i]}
                  className="flex h-full flex-col items-center justify-end gap-1"
                >
                  <div
                    className={`w-[16px] rounded-full ${
                      value === 100 ? "bg-accent" : "bg-[#e3d6c6]"
                    }`}
                    style={{ height: `${value}%` }}
                  />
                  <span className="text-[8px] text-muted">{text.days[i]}</span>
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
                <li key={c.id} className="flex items-center gap-1">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: c.color }}
                  />
                  {channelName(c.id)}
                  <span className="ml-auto text-muted">{c.share}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* последние заказы */}
        <div className={card}>
          <p className={cardTitle}>{text.lastOrders}</p>
          <ul className="mt-1 text-[9px]">
            {ORDERS.map((o, i) => (
              <li
                key={o.time}
                className="grid grid-cols-[34px_1fr_60px_34px_52px] items-center border-t border-[#f1ebe3] py-1 first:border-t-0"
              >
                <span className="text-muted">{o.time}</span>
                <span className="truncate">{text.orders[i]}</span>
                <span className="text-muted">{channelName(o.channel)}</span>
                <span className="text-right font-medium">{o.sum}</span>
                <span className="justify-self-end rounded-full bg-[#f3eee8] px-1.5 py-px text-[8px]">
                  {text.statuses[i]}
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
  const text = useText();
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
            ▶ {text.aiVideo} · Kling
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
            {text.images}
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

// сколько шагов в чек-листе запуска (тексты — в TEXT.deploySteps)
const DEPLOY_COUNT = 5;

export function DeployPreview() {
  const text = useText();
  const [done, setDone] = useState(0);

  const steps = text.deploySteps.map(([title, detail]) => ({ title, detail }));
  const log = [
    "$ git push",
    `→ ${text.log[0]}`,
    "✓ build — 2.1 s",
    `→ ${text.log[1]}`,
    "✓ vela-coffee.me",
  ];

  useEffect(() => {
    // шаги отмечаются по очереди, потом всё начинается сначала
    const timer = setInterval(
      () => setDone((n) => (n >= DEPLOY_COUNT + 2 ? 0 : n + 1)),
      700,
    );
    return () => clearInterval(timer);
  }, []);

  const ready = done >= steps.length;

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
            {ready ? text.published : text.launching}
          </span>
        </div>

        <div className="mt-3 flex flex-1 gap-3">
          {/* чек-лист */}
          <ul className="flex flex-1 flex-col justify-between rounded-xl bg-paper p-3 shadow-sm">
            {steps.map((step, i) => {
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
            {log.slice(0, Math.min(done + 1, log.length)).map((line) => (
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
