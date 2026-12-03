// Экраны для планшета в блоке «Не только сайт».
// Рисуются на «сцене» 520 × ~350 px, TabletFrame сам уменьшает их под размер планшета.
// Все данные здесь — демонстрационные (кофейня Vela).

// ---------- 02 · Ассистент: чат + уведомление в Telegram ----------

const MESSAGES = [
  { from: "client", text: "Есть места на мастер-класс в субботу?" },
  { from: "bot", text: "Да, в 11:00 осталось 3 места. Записать вас?" },
  { from: "client", text: "Да, на двоих" },
  { from: "bot", text: "Готово! Передала заявку бариста — он подтвердит." },
];

export function ChatPreview() {
  return (
    <div className="absolute inset-0 font-inter">
      {/* уведомление владельцу */}
      <div className="absolute left-4 top-1/2 z-10 w-[190px] -translate-y-1/2 rounded-2xl bg-paper px-4 py-3 text-[12px] leading-snug shadow-lg">
        <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-steel">
          Telegram · новая заявка
        </p>
        <p className="mt-1">Мастер-класс, сб 11:00 — 2 человека</p>
      </div>

      {/* окно чата */}
      <div className="absolute right-4 top-1/2 w-[290px] -translate-y-1/2 overflow-hidden rounded-[18px] border border-line bg-paper shadow-xl">
        <div className="flex items-center gap-2 bg-ink px-4 py-2.5 text-paper">
          <span className="h-2 w-2 rounded-full bg-[#4ade80]" />
          <span className="text-[12px] font-medium">
            Ассистент Vela · онлайн
          </span>
        </div>
        <div className="flex flex-col gap-1.5 p-3 text-[12px] leading-snug">
          {MESSAGES.map((m) => (
            <p
              key={m.text}
              className={
                m.from === "client"
                  ? "max-w-[85%] self-end rounded-[12px_12px_4px_12px] bg-ink px-3 py-1.5 text-paper"
                  : "max-w-[85%] self-start rounded-[12px_12px_12px_4px] bg-[#f3eee8] px-3 py-1.5"
              }
            >
              {m.text}
            </p>
          ))}
        </div>
        <div className="border-t border-line px-4 py-2 text-[12px] text-muted">
          Напишите сообщение…
        </div>
      </div>
    </div>
  );
}

// ---------- 03 · Дашборд: неделя кофейни ----------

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
                  className={`w-[10px] rounded-full ${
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
  );
}