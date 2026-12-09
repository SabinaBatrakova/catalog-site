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
  };
  hero: {
    hello: string;
    title: string;
    lead: string;
    text: string;
    notes: string[];
    button: string;
    note: string;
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
    copyright: "Сабина · Будва, Черногория",
    toTop: "Наверх",
  },
};