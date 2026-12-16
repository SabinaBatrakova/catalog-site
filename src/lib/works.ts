import type { Lang } from "@/lib/lang-context";

export type WorkKind = "template" | "client";

export type Package = {
  name: string;
  note: string;
  price: number;
};

export type Screenshot = {
  src: string;
  device: "desktop" | "mobile";
  label: string;
  lang?: Lang; // если скриншот только для одного языка сайта
};

export type Lighthouse = {
  performance: number;
  seo: number;
  accessibility: number;
};

export type Work = {
  id: string;
  kind: WorkKind;
  title: string;
  label: string;
  category: string;
  description: string;
  short: string;
  stack: string[];
  features: string[];
  ai: string | null;
  languages: string;
  time: string;
  href: string;
  external: boolean;
  previewSrc?: string;
  image?: string;
  priceFrom?: number;
  packages?: Package[];
  screenshots?: Screenshot[];
  lighthouse?: Lighthouse;
  soon?: boolean; // проект в работе: заглушка вместо сайта, без ссылки
  // перевод названия и короткого описания (русский — в title / short)
  translations?: Partial<Record<Lang, WorkText>>;
};

export type WorkText = {
  title: string;
  short: string;
};

export const works: Work[] = [
  {
    id: "coffee-1",
    translations: {
      en: {
        title: "Coffee shop",
        short: "Coffee shop website with an interactive coffee machine, menu and coffee bean shop.",
      },
      sr: {
        title: "Pržionica kafe",
        short: "Sajt pržionice kafe sa interaktivnim aparatom za kafu, menijem i prodavnicom kafe u zrnu.",
      },
    },
    kind: "template",
    title: "Кофейня",
    label: "Шаблон",
    category: "Кафе и рестораны",
    description:
      "Лендинг кофейни с обжаркой: кофемашина «готовит» эспрессо по мере прокрутки. Меню, продажа зёрен с корзиной, мастер-классы, контакты.",
    short:
      "Сайт кофейни с интерактивной кофемашиной, меню и магазином кофейных зёрен.",
    stack: ["React", "TypeScript", "Vite", "Tailwind v4"],
    features: ["Анимация по скроллу (canvas)", "Корзина", "Адаптив"],
    ai: "Видео и изображения — Kling AI",
    languages: "EN",
    time: "7–10 дней",
    href: "/templates/coffee-1",
    external: false,
    previewSrc: "/templates/coffee-1",
    screenshots: [
      {
        src: "/works/coffee-mobile.webp",
        device: "mobile",
        label: "Мобильная версия, EN",
      },
    ],
    priceFrom: 500, // TODO: твоя цена
    packages: [
      { name: "Шаблон", note: "ваши тексты и фото", price: 500 },
      { name: "+ ИИ-видео", note: "ролик вашего продукта", price: 650 },
      { name: "Под ключ", note: "дизайн с нуля", price: 900 },
    ],
  },
  {
    id: "tennis-1",
    translations: {
      en: {
        title: "Tennis coach",
        short: "Coach website with training programs, rates and online booking.",
      },
      sr: {
        title: "Teniski trener",
        short: "Sajt trenera sa programima treninga, cijenama i online zakazivanjem.",
      },
    },
    kind: "template",
    title: "Тренер по теннису",
    label: "Шаблон",
    category: "Спорт и тренеры",
    description:
      "Личный сайт тренера: 3D-корт на CSS, структура по теннисному счёту, тарифы и запись на тренировку.",
    short: "Сайт тренера с программами занятий, тарифами и онлайн-записью.",
    stack: ["React", "TypeScript", "Vite", "Tailwind v4"],
    features: ["3D-корт на CSS", "Одностраничник", "Адаптив"],
    ai: null, // TODO: был ли ИИ?
    languages: "EN",
    time: "5–7 дней",
    href: "/templates/tennis-1",
    external: false,
    previewSrc: "/templates/tennis-1",
    priceFrom: 350, // TODO
    packages: [
      { name: "Шаблон", note: "ваши тексты и фото", price: 350 },
      { name: "+ ИИ-видео", note: "живой первый экран", price: 500 },
      { name: "Под ключ", note: "дизайн с нуля", price: 800 },
    ],
  },
  {
    id: "rental-1",
    translations: {
      en: {
        title: "Tourism and rentals",
        short: "Apartments and tours in Montenegro with a catalog in three languages.",
      },
      sr: {
        title: "Turizam i iznajmljivanje",
        short: "Sajt apartmana i izleta u Crnoj Gori sa katalogom na tri jezika.",
      },
    },
    kind: "template",
    title: "Туризм и аренда",
    label: "Шаблон",
    category: "Туризм и недвижимость",
    description:
      "Апартаменты и экскурсии в Черногории: дизайн «почтовые открытки», три языка.",
    short:
      "Сайт апартаментов и экскурсий в Черногории с каталогом на трёх языках.",
    stack: ["React", "TypeScript", "Vite", "Tailwind v4"],
    features: ["Каталог объектов и туров", "Переключатель языков", "Адаптив"],
    ai: null, // TODO
    languages: "RU · EN · SR",
    time: "7–10 дней",
    href: "/templates/rental-1",
    external: false,
    previewSrc: "/templates/rental-1",
    screenshots: [
      {
        src: "/works/rental-mobile-ru.webp",
        device: "mobile",
        label: "Мобильная версия, RU",
        lang: "ru",
      },
      {
        src: "/works/rental-mobile-en.webp",
        device: "mobile",
        label: "Мобильная версия, EN",
        lang: "en",
      },
      {
        src: "/works/rental-mobile-sr.webp",
        device: "mobile",
        label: "Мобильная версия, SR",
        lang: "sr",
      },
    ],
    priceFrom: 450, // TODO
    packages: [
      { name: "Шаблон", note: "ваши тексты и фото", price: 450 },
      { name: "+ ИИ-видео", note: "видео объектов из фото", price: 600 },
      { name: "Под ключ", note: "дизайн с нуля", price: 900 },
    ],
  },
  {
    id: "ipodo-expert-lab",
    translations: {
      en: {
        title: "iPODO Expert Lab",
        short: "Website for an education project with seminar programs and course sign-up.",
      },
      sr: {
        title: "iPODO Expert Lab",
        short: "Sajt obrazovnog projekta sa programima seminara i prijavom na obuku.",
      },
    },
    kind: "client",
    title: "iPODO Expert Lab",
    label: "Реальный проект",
    category: "Обучение",
    description:
      "Сайт школы подологии: программа семинаров, преподаватели и запись на обучение.",
    short:
      "Сайт образовательного проекта с программами семинаров и записью на обучение.",
    stack: ["TODO"],
    features: ["Семинары", "Запись"],
    ai: null,
    languages: "RU · SR",
    time: "TODO",
    href: "https://ipodoexpertlab.com",
    external: true,
    image: "/works/ipodoexpertlab.webp", // десктоп — для карточки в сетке
    screenshots: [
      {
        src: "/works/ipodo-expert-lab-mobile-ru.webp",
        device: "mobile",
        label: "Мобильная версия, RU",
      },
      {
        src: "/works/ipodo-expert-lab-mobile-sr.webp",
        device: "mobile",
        label: "Мобильная версия, SR",
        lang: "sr",
      },
    ],
  },
  {
    id: "ipodo",
    kind: "client",
    title: "iPODO",
    label: "В работе",
    category: "Студия подологии",
    description: "Сайт студии подологии, в разработке.",
    short: "Сайт студии подологии.",
    stack: ["React"],
    features: ["TODO"],
    ai: null,
    languages: "TODO",
    time: "в процессе",
    href: "https://ipodo.me",
    external: true,
    soon: true,
    image: "/works/work-ipodo.webp",
  },
];

// название и короткое описание на нужном языке (если перевода нет — русский)
export function getWorkText(work: Work, lang: Lang): WorkText {
  return (
    work.translations?.[lang] ?? { title: work.title, short: work.short }
  );
}

export function getWork(id: string) {
  return works.find((work) => work.id === id);
}