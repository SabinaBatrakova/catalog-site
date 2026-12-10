import type { Lang } from "@/lib/lang-context";

export type MenuItem = {
  label: string;
  href: string;
};

export type ProcessStep = {
  sticker: string;
  title: string;
  text: string;
};

export type Certificate = {
  title: string;
  date: string;
  href: string;
};

export type HomeContent = {
  header: {
    menu: MenuItem[];
    cta: string;
    openMenu: string;
    closeMenu: string;
    langLabel: string;
  };
  seo: {
    title: string;
    description: string;
  };
  hero: {
    hello: string;
    title: string;
    lead: string;
    text: string;
    notes: string[];
    button: string;
    note: string;
    form: {
      label: string;
      placeholder: string;
      sending: string;
      thanks: string;
      error: string;
    };
    phones: {
      real: string;
      demo: string;
      openSite: string;
      openDemo: string;
      yourLabel: string;
      yourTitle: string;
      yourText: string;
      yourAction: string;
    };
  };
  services: {
    eyebrow: string;
    title: string;
    pricePrefix: string;
    onRequest: string;
    demo: string;
    extrasTitle: string;
    extrasMore: string;
    extrasCta: string;
    example: string;
  };
  works: {
    eyebrow: string;
    title: string;
    intro: string;
    columns: {
      project: string;
      time: string;
      languages: string;
      price: string;
    };
    pricePrefix: string;
    individual: string;
    inProgress: string;
    soonNote: string;
    yourLabel: string;
    yourTitle: string;
    yourText: string;
    aiNote: string;
  };
  process: {
    eyebrow: string;
    title: string;
    intro: string;
    steps: ProcessStep[];
    after: string;
  };
  about: {
    eyebrow: string;
    title: string;
    photoAlt: string;
    photoCaption: string;
    paragraphs: string[];
    stackTitle: string;
    stack: string[];
    approachTitle: string;
    hand: string;
    certificatesTitle: string;
    certificates: Certificate[];
  };
  footer: {
    eyebrow: string;
    title: string;
    text: string;
    hand: string;
    copyEmail: string;
    copied: string;
    copiedAnnounce: string;
    copyright: string;
    toTop: string;
  };
  legal: {
    privacy: string; // ссылка «Политика конфиденциальности»
    company: string; // PIB и адрес фирмы (название — в footer.copyright)
    offer: string; // цены — не оферта
  };
};

export const homeRu: HomeContent = {
  header: {
    menu: [
      { label: "Работы", href: "#works" },
      { label: "Стоимость", href: "#pricing" },
      { label: "Обо мне", href: "#about" },
      { label: "Контакты", href: "#footer" },
    ],
    cta: "Обсудить проект",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    langLabel: "Язык сайта",
  },
  seo: {
    title: "Sabina — сайты по вашим меркам | Независимый веб-разработчик",
    description:
      "Разрабатываю сайты и цифровые инструменты для малого бизнеса и частных специалистов: структура, дизайн, разработка и запуск. Черногория, работаю удалённо.",
  },
  hero: {
    hello: "Привет, я Сабина!",
    title: "Сайты по вашим меркам",
    lead: "От идеи — к работающему цифровому продукту.",
    text: "Разрабатываю сайты и цифровые инструменты для малого бизнеса и частных специалистов. Продумываю структуру, визуальный стиль и функциональность — от первой идеи до запуска готового решения.",
    notes: [
      "Инженерный подход",
      "Без шаблонных решений",
      "Современные технологии",
    ],
    button: "Обсудить проект",
    note: "Без спама — только ответ на вашу заявку",
    form: {
      label: "Куда вам удобно ответить?",
      placeholder: "Telegram или email",
      sending: "Отправляю…",
      thanks: "Спасибо! Скоро напишу вам.",
      error: "Не получилось отправить. Напишите мне в Telegram.",
    },
    phones: {
      real: "Реальный проект",
      demo: "Концепт",
      openSite: "Посмотреть сайт",
      openDemo: "Смотреть концепт",
      yourLabel: "Ваш проект",
      yourTitle: "Ваш бизнес",
      yourText: "Расскажите о задаче — начнём с макета.",
      yourAction: "Обсудить проект",
    },
  },
  services: {
    eyebrow: "Услуги",
    title: "Не только сайт",
    pricePrefix: "от",
    onRequest: "по задаче",
    demo: "Демо",
    extrasTitle: "можно добавить к сайту",
    extrasMore: "…и другие ИИ-решения под вашу задачу.",
    extrasCta: "Обсудить подключение",
    example: "Пример на демо-данных кофейни Vela",
  },
  works: {
    eyebrow: "Шаблоны и проекты",
    title: "Работы и цены",
    intro:
      "Шаблон — готовая основа под вашу нишу. Адаптирую его под ваш бизнес: тексты, фото, цвета, контакты. Итоговая цена зависит от количества страниц и функций.",
    columns: {
      project: "Проект",
      time: "Срок",
      languages: "Языки",
      price: "Стоимость",
    },
    pricePrefix: "от",
    individual: "Индивидуально",
    inProgress: "В работе",
    soonNote: "скоро покажу",
    yourLabel: "Ваш проект",
    yourTitle: "Ваш бизнес",
    yourText: "Оставьте контакт в форме выше — начнём с макета.",
    aiNote:
      "Концепция, дизайн и код — Сабина. В разработке использую ИИ-инструменты.",
  },
  process: {
    eyebrow: "Процесс",
    title: "Как я работаю",
    intro:
      "От первой идеи до готового сайта — последовательно, с согласованием на каждом важном этапе.",
    steps: [
      {
        sticker: "Идея",
        title: "Погружение в задачу",
        text: "Обсуждаем ваш бизнес, аудиторию и цели проекта. Определяем, какие страницы, функции и решения действительно нужны.",
      },
      {
        sticker: "Проектирование",
        title: "Структура и визуальная концепция",
        text: "Продумываю структуру сайта, навигацию и визуальный стиль. Показываю макет и согласовываю его с вами до начала разработки.",
      },
      {
        sticker: "Разработка",
        title: "Создание и запуск",
        text: "Разрабатываю сайт, адаптирую его для смартфонов и планшетов, проверяю работу всех элементов. Помогаю с подключением домена и хостинга и публикую готовый сайт.",
      },
    ],
    after:
      "После запуска передаю доступы и краткую инструкцию.\nТехническая поддержка и дальнейшие доработки согласовываются отдельно.",
  },
  about: {
    eyebrow: "Нестандартный путь в веб-разработку",
    title: "Создаю сайты, в которых идея встречается с системой",
    photoAlt: "Сабина, веб-разработчик",
    photoCaption: "Сабина",
    paragraphs: [
      "Меня зовут Сабина. Более десяти лет я работала инженером-экологом в нефтяной и автомобильной промышленности — в сферах, где особенно важны системное мышление, точность и внимание к деталям.",
      "Со временем интерес к технологиям перерос в новое профессиональное направление. Я прошла обучение в RS School и получила сертификаты по JavaScript / Front-end и React.",
      "Сегодня я самостоятельно разрабатываю веб-проекты на JavaScript, React и TypeScript — от идеи и проектирования структуры до реализации и публикации готового сайта.",
      "В работе использую AI-инструменты для исследования, прототипирования и проверки идей. Они помогают ускорять процесс разработки, но решения по структуре, визуальной концепции и реализации я принимаю и контролирую самостоятельно.",
    ],
    stackTitle: "Основной стек",
    stack: ["JavaScript", "TypeScript", "React", "HTML", "CSS"],
    approachTitle: "Мой подход",
    hand: "Соединяю инженерную логику, творческое мышление и современные технологии, чтобы ваши идеи обретали работающую форму.",
    certificatesTitle: "Сертификаты RS School",
    certificates: [
      {
        title: "JavaScript / Front-end",
        date: "апрель 2026",
        href: "https://app.rs.school/certificate/j17sabbv",
      },
      {
        title: "React",
        date: "июль 2026",
        href: "https://app.rs.school/certificate/kcdyzo9v",
      },
    ],
  },
  footer: {
    eyebrow: "Контакты",
    title: "У каждой хорошей идеи есть продолжение",
    text: "Расскажите немного о своём бизнесе и о том, каким вы видите сайт. Я изучу задачу и предложу, с чего лучше начать.",
    hand: "Необязательно знать все детали заранее. Разберёмся вместе.",
    copyEmail: "Скопировать e-mail",
    copied: "Скопировано ✓",
    copiedAnnounce: "Адрес почты скопирован",
    copyright: "VKS – GROUP DOO",
    toTop: "Наверх",
  },
  legal: {
    privacy: "Политика конфиденциальности",
    company:
      "PIB\u00a003544486, ул.\u00a0XVI, локал\u00a07, Будва, Черногория",
    offer:
      "Цены на сайте — ориентиры и не являются публичной офертой. Условия фиксируются в договоре.",
  },
};

export const homeEn: HomeContent = {
  header: {
    menu: [
      { label: "Works", href: "#works" },
      { label: "Pricing", href: "#pricing" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#footer" },
    ],
    cta: "Discuss a project",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    langLabel: "Site language",
  },
  seo: {
    title: "Sabina — websites made to measure | Independent web developer",
    description:
      "Websites and digital tools for small businesses and independent professionals: structure, design, development and launch. Based in Montenegro, working remotely.",
  },
  hero: {
    hello: "Hi, I’m Sabina",
    title: "Websites made to measure",
    lead: "From idea to a working digital product.",
    text: "I build websites and digital tools for small businesses and independent professionals. I plan the structure, visual style and functionality — from the first idea to the launch of a finished solution.",
    notes: [
      "Engineering approach",
      "No template solutions",
      "Modern technologies",
    ],
    button: "Discuss a project",
    note: "No spam — just a reply to your request",
    form: {
      label: "Where should I reply?",
      placeholder: "Telegram or email",
      sending: "Sending…",
      thanks: "Thank you! I’ll get back to you soon.",
      error: "Couldn’t send it. Please message me on Telegram.",
    },
    phones: {
      real: "Real project",
      demo: "Concept",
      openSite: "View website",
      openDemo: "View concept",
      yourLabel: "Your project",
      yourTitle: "Your business",
      yourText: "Tell me about your task — we’ll start with a mockup.",
      yourAction: "Discuss a project",
    },
  },
  services: {
    eyebrow: "Services",
    title: "More than a website",
    pricePrefix: "from",
    onRequest: "on request",
    demo: "Demo",
    extrasTitle: "can be added to a website",
    extrasMore: "…and other AI solutions for your task.",
    extrasCta: "Discuss integration",
    example: "Example with demo data from Vela coffee shop",
  },
  works: {
    eyebrow: "Concepts and projects",
    title: "Works and prices",
    intro:
      "A concept is a ready base for your niche. I adapt it to your business: texts, photos, colors, contacts. The final price depends on the number of pages and features.",
    columns: {
      project: "Project",
      time: "Timeline",
      languages: "Languages",
      price: "Price",
    },
    pricePrefix: "from",
    individual: "Custom quote",
    inProgress: "In progress",
    soonNote: "coming soon",
    yourLabel: "Your project",
    yourTitle: "Your business",
    yourText: "Leave your contact in the form above — we’ll start with a mockup.",
    aiNote:
      "Concept, design and code — Sabina. I use AI tools in development.",
  },
  process: {
    eyebrow: "Process",
    title: "How I work",
    intro:
      "From the first idea to a finished website — step by step, with your approval at every key stage.",
    steps: [
      {
        sticker: "Idea",
        title: "Understanding the task",
        text: "We discuss your business, audience and project goals. We decide which pages, features and solutions you really need.",
      },
      {
        sticker: "Design",
        title: "Structure and visual concept",
        text: "I plan the site structure, navigation and visual style. I show you the mockup and agree it with you before development starts.",
      },
      {
        sticker: "Development",
        title: "Build and launch",
        text: "I build the website, adapt it for smartphones and tablets and test every element. I help connect the domain and hosting and publish the finished site.",
      },
    ],
    after:
      "After launch I hand over access and a short guide.\nTechnical support and further improvements are agreed separately.",
  },
  about: {
    eyebrow: "An unconventional path into web development",
    title: "I create websites where ideas meet systems",
    photoAlt: "Sabina, web developer",
    photoCaption: "Sabina",
    paragraphs: [
      "My name is Sabina. For more than ten years I worked as an environmental engineer in the oil and automotive industries — fields where systems thinking, precision and attention to detail matter most.",
      "Over time, my interest in technology grew into a new profession. I studied at RS School and earned certificates in JavaScript / Front-end and React.",
      "Today I independently build web projects with JavaScript, React and TypeScript — from the idea and structure planning to development and publishing the finished website.",
      "I use AI tools for research, prototyping and testing ideas. They help speed up development, but I make and oversee all decisions on structure, visual concept and implementation myself.",
    ],
    stackTitle: "Core stack",
    stack: ["JavaScript", "TypeScript", "React", "HTML", "CSS"],
    approachTitle: "My approach",
    hand: "I combine engineering logic, creative thinking and modern technologies so that your ideas take a working shape.",
    certificatesTitle: "RS School certificates",
    certificates: [
      {
        title: "JavaScript / Front-end",
        date: "April 2026",
        href: "https://app.rs.school/certificate/j17sabbv",
      },
      {
        title: "React",
        date: "July 2026",
        href: "https://app.rs.school/certificate/kcdyzo9v",
      },
    ],
  },
  footer: {
    eyebrow: "Contact",
    title: "Every good idea deserves a next step",
    text: "Tell me a little about your business and how you see your website. I’ll look into the task and suggest the best place to start.",
    hand: "You don’t need to know every detail in advance. We’ll figure it out together.",
    copyEmail: "Copy email",
    copied: "Copied ✓",
    copiedAnnounce: "Email address copied",
    copyright: "VKS – GROUP DOO",
    toTop: "Back to top",
  },
  legal: {
    privacy: "Privacy policy",
    company:
      "Tax ID (PIB) 03544486, ul.\u00a0XVI, Lokal br.\u00a07, Budva, Montenegro",
    offer:
      "Prices on this website are indicative and do not constitute a binding offer. Terms are set out in the contract.",
  },
};

// Сербский (латиница, иекавский вариант — как пишут в Черногории)
export const homeSr: HomeContent = {
  header: {
    menu: [
      { label: "Radovi", href: "#works" },
      { label: "Cijene", href: "#pricing" },
      { label: "O meni", href: "#about" },
      { label: "Kontakt", href: "#footer" },
    ],
    cta: "Dogovorimo projekat",
    openMenu: "Otvori meni",
    closeMenu: "Zatvori meni",
    langLabel: "Jezik sajta",
  },
  seo: {
    title: "Sabina — sajtovi po vašoj mjeri | Nezavisna web programerka",
    description:
      "Sajtovi i digitalni alati za mali biznis i samostalne stručnjake: struktura, dizajn, izrada i pokretanje. Crna Gora, radim i na daljinu.",
  },
  hero: {
    hello: "Zdravo, ja sam Sabina!",
    title: "Sajtovi po vašoj mjeri",
    lead: "Od ideje — do digitalnog proizvoda koji radi.",
    text: "Izrađujem sajtove i digitalne alate za mali biznis i samostalne stručnjake. Osmišljavam strukturu, vizuelni stil i funkcionalnost — od prve ideje do pokretanja gotovog rješenja.",
    notes: [
      "Inženjerski pristup",
      "Bez šablonskih rješenja",
      "Savremene tehnologije",
    ],
    button: "Dogovorimo projekat",
    note: "Bez spama — samo odgovor na vaš upit",
    form: {
      label: "Gdje da vam odgovorim?",
      placeholder: "Telegram ili email",
      sending: "Šaljem…",
      thanks: "Hvala! Javiću vam se uskoro.",
      error: "Slanje nije uspjelo. Pišite mi na Telegram.",
    },
    phones: {
      real: "Klijentski projekat",
      demo: "Koncept",
      openSite: "Pogledaj sajt",
      openDemo: "Pogledaj koncept",
      yourLabel: "Vaš projekat",
      yourTitle: "Vaš biznis",
      yourText: "Opišite zadatak — počećemo od makete.",
      yourAction: "Dogovorimo projekat",
    },
  },
  services: {
    eyebrow: "Usluge",
    title: "Ne samo sajt",
    pricePrefix: "od",
    onRequest: "po dogovoru",
    demo: "Demo",
    extrasTitle: "može se dodati sajtu",
    extrasMore: "…i druga AI rješenja za vaš zadatak.",
    extrasCta: "Dogovorimo povezivanje",
    example: "Primjer sa demo podacima pržionice Vela",
  },
  works: {
    eyebrow: "Koncepti i projekti",
    title: "Radovi i cijene",
    intro:
      "Koncept je gotova osnova za vašu nišu. Prilagođavam ga vašem biznisu: tekstovi, fotografije, boje, kontakti. Konačna cijena zavisi od broja stranica i funkcija.",
    columns: {
      project: "Projekat",
      time: "Rok",
      languages: "Jezici",
      price: "Cijena",
    },
    pricePrefix: "od",
    individual: "Po dogovoru",
    inProgress: "U izradi",
    soonNote: "uskoro",
    yourLabel: "Vaš projekat",
    yourTitle: "Vaš biznis",
    yourText: "Ostavite kontakt u formi iznad — počećemo od makete.",
    aiNote:
      "Koncept, dizajn i kod — Sabina. U radu koristim AI alate.",
  },
  process: {
    eyebrow: "Proces",
    title: "Kako radim",
    intro:
      "Od prve ideje do gotovog sajta — korak po korak, uz dogovor u svakoj važnoj fazi.",
    steps: [
      {
        sticker: "Ideja",
        title: "Upoznavanje sa zadatkom",
        text: "Razgovaramo o vašem biznisu, publici i ciljevima projekta. Određujemo koje stranice, funkcije i rješenja su vam zaista potrebni.",
      },
      {
        sticker: "Projektovanje",
        title: "Struktura i vizuelni koncept",
        text: "Osmišljavam strukturu sajta, navigaciju i vizuelni stil. Pokazujem vam maketu i usaglašavam je sa vama prije početka izrade.",
      },
      {
        sticker: "Izrada",
        title: "Izrada i pokretanje",
        text: "Izrađujem sajt, prilagođavam ga za telefone i tablete i provjeravam rad svih elemenata. Pomažem pri povezivanju domena i hostinga i objavljujem gotov sajt.",
      },
    ],
    after:
      "Nakon pokretanja predajem pristupe i kratko uputstvo.\nTehnička podrška i dalje dorade dogovaraju se posebno.",
  },
  about: {
    eyebrow: "Nesvakidašnji put u web razvoj",
    title: "Pravim sajtove u kojima se ideja susreće sa sistemom",
    photoAlt: "Sabina, web programerka",
    photoCaption: "Sabina",
    paragraphs: [
      "Zovem se Sabina. Više od deset godina radila sam kao inženjerka zaštite životne sredine u naftnoj i automobilskoj industriji — oblastima u kojima su posebno važni sistemsko razmišljanje, preciznost i pažnja prema detaljima.",
      "Vremenom je interesovanje za tehnologije preraslo u novi profesionalni pravac. Završila sam obuku u RS School i stekla sertifikate iz oblasti JavaScript / Front-end i React.",
      "Danas samostalno razvijam web projekte u JavaScript, React i TypeScript — od ideje i osmišljavanja strukture do izrade i objave gotovog sajta.",
      "U radu koristim AI alate za istraživanje, izradu prototipova i provjeru ideja. Oni ubrzavaju razvoj, ali odluke o strukturi, vizuelnom konceptu i realizaciji donosim i kontrolišem sama.",
    ],
    stackTitle: "Osnovni stek",
    stack: ["JavaScript", "TypeScript", "React", "HTML", "CSS"],
    approachTitle: "Moj pristup",
    hand: "Spajam inženjersku logiku, kreativno razmišljanje i savremene tehnologije kako bi vaše ideje dobile oblik koji radi.",
    certificatesTitle: "RS School sertifikati",
    certificates: [
      {
        title: "JavaScript / Front-end",
        date: "april 2026",
        href: "https://app.rs.school/certificate/j17sabbv",
      },
      {
        title: "React",
        date: "jul 2026",
        href: "https://app.rs.school/certificate/kcdyzo9v",
      },
    ],
  },
  footer: {
    eyebrow: "Kontakt",
    title: "Svaka dobra ideja ima nastavak",
    text: "Napišite mi nešto o svom biznisu i o tome kakav sajt zamišljate. Proučiću zadatak i predložiti odakle je najbolje početi.",
    hand: "Ne morate unaprijed znati sve detalje. Zajedno ćemo to riješiti.",
    copyEmail: "Kopiraj email",
    copied: "Kopirano ✓",
    copiedAnnounce: "Email adresa je kopirana",
    copyright: "VKS – GROUP DOO",
    toTop: "Na vrh",
  },
  legal: {
    privacy: "Politika privatnosti",
    company:
      "PIB\u00a003544486, ul.\u00a0XVI, lokal br.\u00a07, Budva, Crna Gora",
    offer:
      "Cijene na sajtu su orijentacione i ne predstavljaju javnu ponudu. Uslovi se utvrđuju ugovorom.",
  },
};

// все языки — хук useHome() выбирает нужный
export const home: Record<Lang, HomeContent> = {
  ru: homeRu,
  en: homeEn,
  sr: homeSr,
};