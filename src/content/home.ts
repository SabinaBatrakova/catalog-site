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
    motto: string;
    button: string;
    note: string;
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
      { label: "Услуги", href: "#services" },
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
    lead: "Создаю сайты для малого бизнеса и частных специалистов — от лаконичных страниц до онлайн-витрин с каталогом и заказами.",
    text: "Я независимый веб-разработчик: сначала разбираюсь в вашей задаче, потом проектирую и пишу код. Вы общаетесь напрямую с тем, кто делает ваш сайт.",
    motto: "От идеи — к продуманному решению.",
    button: "Обсудить мой проект",
    note: "Шаблоны и индивидуальные проекты · Сначала макет — потом код",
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
      "От первой идеи до готового сайта — по шагам и с согласованием на каждом важном этапе.",
    steps: [
      {
        sticker: "Идея",
        title: "Погружение в задачу",
        text: "Обсуждаем ваш бизнес, клиентов и цели. Определяем, какие страницы и функции действительно нужны.",
      },
      {
        sticker: "Структура",
        title: "Структура и дизайн",
        text: "Продумываю структуру, навигацию и визуальный стиль. Показываю макет, вместе вносим правки.",
      },
      {
        sticker: "Готово",
        title: "Разработка и запуск",
        text: "Пишу код, адаптирую сайт под телефоны, подключаю нужные функции и проверяю всё перед публикацией.",
      },
    ],
    after:
      "После запуска передаю доступы и короткую инструкцию. Доработки — по договорённости.",
  },
  about: {
    eyebrow: "Обо мне",
    title: "Создаю сайты, в которых идея встречается с системой",
    photoAlt: "Сабина, веб-разработчик",
    photoCaption: "Сабина",
    paragraphs: [
      "Меня зовут Сабина. Больше десяти лет я работала инженером-экологом в нефтяной и автомобильной промышленности — там, где всё держится на системе, расчётах и внимании к деталям.",
      "В веб-разработку я пришла сама: прошла обучение в RS School, получила сертификаты по JavaScript и React и теперь делаю сайты на React и TypeScript.",
      "Я не работала в IT-компании и выбрала независимый формат осознанно: сама веду каждый проект от первого разговора до запуска.",
      "В работе использую ИИ-инструменты для прототипов и проверки идей. Структуру, дизайн и код продумываю и проверяю сама.",
    ],
    hand: "Мой подход — соединять логику, эстетику и функциональность, чтобы ваша идея обрела правильную форму.",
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