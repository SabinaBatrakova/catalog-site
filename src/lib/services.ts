// ---------- Типы ----------

export type ServiceStatus = "available" | "soon";

export type Service = {
  id: string;
  number: string; // порядковый номер в блоке: "01"
  title: string; // полное название: «Витрина и интернет-магазин»
  tab: string; // короткое название для переключателя
  tagline: string; // большой заголовок услуги
  text: string[]; // абзацы описания
  priceFrom?: number; // в евро; нет — цена после запуска демо
  monthly?: number; // ежемесячное обслуживание, если есть
  features: string[];
  note?: string; // примечание мелким шрифтом
  button: string; // текст кнопки формы
  status: ServiceStatus;
  demoWorkId?: string; // какой шаблон показать в планшете (id из works.ts)
};

// ---------- Данные ----------

export const services: Service[] = [
  {
    id: "shop",
    number: "01",
    title: "Витрина и интернет-магазин",
    tab: "Витрина",
    tagline: "Ваши товары. Ваша витрина. Ваши продажи.",
    text: [
      "Онлайн-витрина, где удобно знакомиться с ассортиментом, выбирать товары и оформлять заказ — без лишней переписки.",
      "Для кофеен, мастерских, локальных брендов и небольших магазинов.",
    ],
    priceFrom: 400,
    features: [
      "До 30 товаров",
      "Каталог",
      "Корзина",
      "Заказы в Telegram или на почту",
    ],
    note: "Онлайн-оплата — по согласованию, от 800 €.",
    button: "Хочу свою витрину",
    status: "available",
    demoWorkId: "coffee-1",
  },
  {
    id: "assistant",
    number: "02",
    title: "ИИ-ассистент для сайта",
    tab: "Ассистент",
    tagline: "Клиенты спрашивают. Сайт отвечает.",
    text: [
      "Ассистент отвечает на частые вопросы об услугах, ценах и свободных датах и передаёт заявки вам в Telegram или на почту.",
      "Клиенты не ждут ответа, а у вас меньше повторяющейся переписки.",
    ],
    features: [
      "Ответы на частые вопросы",
      "Сбор заявок",
      "Уведомления в Telegram или на почту",
    ],
    note: "Стоимость — после запуска демо.",
    button: "Узнать о запуске",
    status: "soon",
  },
  {
    id: "dashboard",
    number: "03",
    title: "Дашборд для бизнеса",
    tab: "Дашборд",
    tagline: "Порядок в данных. Ясность в решениях.",
    text: [
      "Продажи, заявки и загрузка — на одном экране. Собираю данные из Google Sheets и Excel в наглядные отчёты, чтобы вы видели общую картину без ручных таблиц.",
    ],
    features: ["Google Sheets и Excel", "Продажи и заявки", "Наглядные отчёты"],
    note: "Стоимость — после запуска демо.",
    button: "Узнать о запуске",
    status: "soon",
  },
];

// Готовые списки для блоков
export const availableServices = services.filter(
  (service) => service.status === "available",
);
export const soonServices = services.filter(
  (service) => service.status === "soon",
);