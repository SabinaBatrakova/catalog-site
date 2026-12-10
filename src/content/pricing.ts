import type { Lang } from "@/lib/lang-context";

export type PriceItem = {
  name: string;
  priceFrom?: number; // нет цены → «Индивидуальный расчёт»
  audience?: string; // для кого / какие задачи
  time?: string;
  includesLabel?: string; // свой заголовок списка вместо «Что входит»
  includes: string[];
  addons?: string; // «Дополнительные функции» — по согласованию
  limits?: {
    // ограничения базового пакета
    title: string;
    items: string[];
    note: string;
  };
  note?: string; // условия и что считается отдельно
};

export type PriceCategory = {
  number: string;
  title: string;
  lead: string;
  sticker?: string; // слово в «наклейке» на карточке
  example?: string; // подпись под планшетом
  items: PriceItem[];
};

export type TermsGroup = {
  title: string;
  items: string[];
};

export type PricingContent = {
  eyebrow: string;
  title: string;
  intro: string;
  hand: string;
  pricePrefix: string;
  currency: string;
  individualLabel: string;
  includesLabel: string;
  addonsLabel: string;
  timeLabel: string;
  payment: {
    title: string; // «Оплата и доступы»
    text: string;
  };
  download: string;
  pdfHref: string;
  categories: PriceCategory[];
  extras: {
    eyebrow: string;
    title: string;
    intro: string;
  };
  terms: {
    title: string;
    groups: TermsGroup[];
    note?: string;
  };
  cta: {
    title: string;
    button: string;
  };
};

export const pricingRu: PricingContent = {
  eyebrow: "Услуги",
  title: "Стоимость",
  intro:
    "Основное направление — разработка сайтов под ключ: от структуры до публикации.",
  hand: "цены — стартовые ориентиры, итог — после обсуждения задачи",
  pricePrefix: "от",
  currency: "€",
  individualLabel: "Индивидуальный расчёт",
  includesLabel: "Что входит",
  addonsLabel: "Дополнительные функции",
  timeLabel: "Срок",
  payment: {
    title: "Оплата и доступы",
    text: "50% до начала работы, 50% после запуска. После полной оплаты домен, хостинг и код оформляются на вас — передаю все доступы.",
  },
  download: "Скачать прайс PDF",
  pdfHref: "/price/sabina-price-ru.pdf",
  extras: {
    eyebrow: "Дополнительно",
    title: "Не только сайт",
    intro: "Направления, которые дополняют сайт или решают отдельную задачу.",
  },
  categories: [
    {
      number: "01",
      title: "Разработка сайтов",
      lead: "Основное направление",
      items: [
        {
          name: "Сайт-визитка / Landing Page",
          priceFrom: 400,
          audience: "Для частных специалистов, услуг и небольшого бизнеса.",
          time: "7–10 рабочих дней",
          includes: [
            "Одностраничный сайт с продуманной структурой",
            "Адаптивная версия для смартфонов и планшетов",
            "Блоки об услугах, преимуществах, контактах и FAQ — в зависимости от задачи",
            "Форма заявки или переход в мессенджер",
            "Базовая техническая SEO-подготовка",
            "Проверка и публикация сайта",
          ],
        },
        {
          name: "Многостраничный сайт",
          priceFrom: 750,
          audience:
            "Для компаний и специалистов, которым нужно подробно представить несколько направлений или услуг.",
          time: "2–3 недели",
          includes: [
            "До 5 основных страниц: главная, услуги, о нас, проекты, контакты",
            "Продуманная структура и навигация",
            "Индивидуальная визуальная концепция",
            "Разработка на JavaScript / TypeScript / React",
            "Формы обратной связи и переходы в мессенджеры",
            "Базовая техническая SEO-подготовка",
            "Проверка и публикация сайта",
          ],
          note: "Дополнительные страницы оцениваются отдельно.",
        },
        {
          name: "Сайт-каталог / Витрина",
          priceFrom: 950,
          audience:
            "Для компаний, которым нужно показать товары, услуги, объекты или варианты размещения.",
          time: "после оценки проекта",
          includes: [
            "Каталог с разделами и категориями",
            "Карточки товаров, услуг или объектов",
            "Отдельные страницы с описанием и изображениями",
            "Форма запроса, заказа или переход к контакту",
            "Адаптивная версия",
            "Проверка и публикация сайта",
          ],
          addons:
            "Фильтрация и поиск — по согласованию. Стоимость зависит от сложности и оценивается отдельно.",
          limits: {
            title: "Базовая стоимость — витрина без",
            items: [
              "Онлайн-оплаты",
              "Личного кабинета пользователя",
              "Административной панели для самостоятельного управления контентом",
            ],
            note: "Добавление этих функций обсуждается отдельно и влияет на итоговую стоимость.",
          },
          note: "Срок определяется после оценки структуры и функциональности проекта.",
        },
        {
          name: "Интернет-магазин",
          audience:
            "Для бизнеса, которому нужен полноценный инструмент онлайн-продаж с каталогом товаров и оформлением заказов.",
          includesLabel: "Возможный функционал",
          includes: [
            "Каталог товаров и категории",
            "Карточки товаров с описанием и изображениями",
            "Корзина",
            "Оформление заказа",
            "Уведомления о заказах на email или в Telegram",
            "Онлайн-оплата — после согласования платёжного провайдера и технических возможностей",
            "Адаптивная версия",
            "Проверка и публикация",
          ],
          note: "Стоимость и сроки зависят от количества товаров, логики оформления заказа, платёжных интеграций и дополнительных требований.",
        },
      ],
    },
    {
      number: "02",
      title: "Веб-приложения",
      lead: "Простые интерактивные задачи",
      sticker: "Инструмент",
      example: "Пример: инструмент для кофейни на демо-данных",
      items: [
        {
          name: "Небольшое веб-приложение",
          priceFrom: 600,
          audience:
            "Калькуляторы, квизы, планировщики, интерактивные справочники и небольшие инструменты для бизнеса.",
          includes: [
            "Обсуждение задачи и пользовательского сценария",
            "Проектирование логики",
            "Разработка интерфейса на JavaScript / React",
            "Адаптация под мобильные устройства",
            "Проверка основных сценариев",
            "Публикация приложения",
          ],
          note: "Цена зависит от сложности логики, количества экранов, хранения данных, внешних API и серверной части.",
        },
      ],
    },
    {
      number: "03",
      title: "AI-контент",
      lead: "Дополнительное направление",
      sticker: "Визуал",
      example: "Ролик и кадры для демо Vela — Kling AI",
      items: [
        {
          name: "Генерация изображений",
          priceFrom: 70,
          audience: "Небольшой пакет — до 5 изображений.",
          includes: [
            "Подбор визуального направления",
            "Подготовка промптов",
            "Генерация и отбор результатов",
            "Базовая адаптация под задачу",
          ],
          note: "Сложная ретушь и дополнительные форматы — отдельно.",
        },
        {
          name: "Короткое AI-видео",
          priceFrom: 100,
          audience:
            "Короткие ролики с помощью AI-инструментов, например Kling.",
          includes: [
            "Разработка идеи",
            "Визуальный сценарий",
            "Генерация короткого ролика",
            "Один круг правок в рамках концепции",
          ],
          note: "Цена зависит от длительности, количества сцен и генераций. Сложный монтаж и озвучивание — отдельно.",
        },
      ],
    },
    {
      number: "04",
      title: "Техническая настройка",
      lead: "Для уже готового сайта",
      sticker: "Запуск",
      example: "Пример: запуск сайта на своём домене",
      items: [
        {
          name: "Домен, хостинг и публикация",
          priceFrom: 80,
          audience: "Чтобы технически запустить готовый сайт или приложение.",
          includes: [
            "Подключение домена и настройка DNS",
            "Настройка хостинга или платформы",
            "Публикация и проверка доступности",
            "Базовый CI/CD, если платформа поддерживает",
          ],
          note: "Для сайтов, которые я делаю под ключ, публикация уже входит в стоимость.",
        },
      ],
    },
  ],
  terms: {
    title: "Общие условия",
    groups: [
      {
        title: "Правки",
        items: [
          "В стоимость входят 2 раунда правок на этапе согласования дизайна",
          "Замечания передаются одним согласованным списком в каждом раунде",
          "Изменения утверждённой структуры, новые страницы и дополнительный функционал оцениваются отдельно",
        ],
      },
      {
        title: "Домен и хостинг",
        items: [
          "Домен и хостинг не входят в стоимость разработки",
          "Помогаю с выбором, подключением и настройкой в рамках проекта",
        ],
      },
      {
        title: "Контент",
        items: [
          "Тексты, фотографии и материалы предоставляет клиент",
          "Подготовка контента, дополнительные изображения и AI-визуалы могут оцениваться отдельно",
        ],
      },
      {
        title: "После запуска",
        items: [
          "Передаю клиенту доступы к сайту и подключённым сервисам",
          "Техническая поддержка, обновление контента и доработки не входят в стоимость разработки и согласовываются отдельно",
        ],
      },
      {
        title: "Дополнительно",
        items: [
          "Платные подписки, лицензии и сторонние сервисы оплачиваются отдельно",
          "Сложные интеграции и подключение внешних сервисов оцениваются индивидуально",
          "Функции и работы, не предусмотренные согласованным объёмом проекта, рассчитываются дополнительно",
        ],
      },
    ],
    note: "Все дополнительные задачи согласовываются отдельно до начала работ. Сроки разработки отсчитываются после получения необходимых материалов и согласования структуры проекта.",
  },
  cta: {
    title: "Не знаете, какой вариант подходит? Расскажите о задаче — подскажу.",
    button: "Обсудить проект",
  },
};

export const pricingEn: PricingContent = {
  eyebrow: "Services",
  title: "Pricing",
  intro:
    "My main focus is turnkey website development: from structure to launch.",
  hand: "prices are starting points — the final cost comes after we discuss your task",
  pricePrefix: "from",
  currency: "€",
  individualLabel: "Custom quote",
  includesLabel: "What’s included",
  addonsLabel: "Additional features",
  timeLabel: "Timeline",
  payment: {
    title: "Payment and access",
    text: "50% before work starts, 50% after launch. Once paid in full, the domain, hosting and code are yours — I hand over all access.",
  },
  download: "Download price list PDF",
  pdfHref: "/price/sabina-price-en.pdf",
  extras: {
    eyebrow: "Additionally",
    title: "More than a website",
    intro: "Services that complement a website or solve a separate task.",
  },
  categories: [
    {
      number: "01",
      title: "Website development",
      lead: "Main focus",
      items: [
        {
          name: "One-page website / Landing page",
          priceFrom: 400,
          audience:
            "For independent professionals, service providers and small businesses.",
          time: "7–10 working days",
          includes: [
            "One-page website with a well-planned structure",
            "Responsive version for smartphones and tablets",
            "Sections on services, benefits, contacts and FAQ — depending on the task",
            "Request form or link to a messenger",
            "Basic technical SEO setup",
            "Testing and publishing the website",
          ],
        },
        {
          name: "Multi-page website",
          priceFrom: 750,
          audience:
            "For companies and professionals who need to present several services or areas in detail.",
          time: "2–3 weeks",
          includes: [
            "Up to 5 main pages: home, services, about, projects, contact",
            "Well-planned structure and navigation",
            "Custom visual concept",
            "Development with JavaScript / TypeScript / React",
            "Contact forms and links to messengers",
            "Basic technical SEO setup",
            "Testing and publishing the website",
          ],
          note: "Additional pages are quoted separately.",
        },
        {
          name: "Catalog / Showcase website",
          priceFrom: 950,
          audience:
            "For companies that need to present products, services, properties or accommodation options.",
          time: "after project assessment",
          includes: [
            "Catalog with sections and categories",
            "Product, service or property cards",
            "Separate pages with descriptions and images",
            "Request or order form, or link to contact",
            "Responsive version",
            "Testing and publishing the website",
          ],
          addons:
            "Filtering and search — on request. The cost depends on complexity and is quoted separately.",
          limits: {
            title: "The base price covers a showcase without",
            items: [
              "Online payment",
              "User accounts",
              "An admin panel for managing content yourself",
            ],
            note: "Adding these features is discussed separately and affects the final price.",
          },
          note: "The timeline is set after assessing the project’s structure and functionality.",
        },
        {
          name: "Online store",
          audience:
            "For businesses that need a complete online sales tool with a product catalog and checkout.",
          includesLabel: "Possible features",
          includes: [
            "Product catalog and categories",
            "Product cards with descriptions and images",
            "Shopping cart",
            "Checkout",
            "Order notifications by email or Telegram",
            "Online payment — once the payment provider and technical options are agreed",
            "Responsive version",
            "Testing and publishing",
          ],
          note: "Price and timeline depend on the number of products, checkout logic, payment integrations and additional requirements.",
        },
      ],
    },
    {
      number: "02",
      title: "Web applications",
      lead: "Simple interactive tools",
      sticker: "Tool",
      example: "Example: a coffee shop tool with demo data",
      items: [
        {
          name: "Small web application",
          priceFrom: 600,
          audience:
            "Calculators, quizzes, planners, interactive guides and small business tools.",
          includes: [
            "Discussing the task and user scenario",
            "Designing the logic",
            "Interface development with JavaScript / React",
            "Adaptation for mobile devices",
            "Testing the main scenarios",
            "Publishing the application",
          ],
          note: "The price depends on the complexity of the logic, number of screens, data storage, external APIs and server side.",
        },
      ],
    },
    {
      number: "03",
      title: "AI content",
      lead: "Additional service",
      sticker: "Visuals",
      example: "Video and stills for the Vela demo — Kling AI",
      items: [
        {
          name: "Image generation",
          priceFrom: 70,
          audience: "Small package — up to 5 images.",
          includes: [
            "Choosing a visual direction",
            "Preparing prompts",
            "Generating and selecting results",
            "Basic adaptation to the task",
          ],
          note: "Complex retouching and additional formats — separately.",
        },
        {
          name: "Short AI video",
          priceFrom: 100,
          audience: "Short clips made with AI tools such as Kling.",
          includes: [
            "Developing the idea",
            "Visual script",
            "Generating a short clip",
            "One round of revisions within the concept",
          ],
          note: "The price depends on length, number of scenes and generations. Complex editing and voice-over — separately.",
        },
      ],
    },
    {
      number: "04",
      title: "Technical setup",
      lead: "For an existing website",
      sticker: "Launch",
      example: "Example: launching a site on its own domain",
      items: [
        {
          name: "Domain, hosting and publishing",
          priceFrom: 80,
          audience:
            "To technically launch a finished website or application.",
          includes: [
            "Connecting the domain and DNS setup",
            "Hosting or platform setup",
            "Publishing and availability check",
            "Basic CI/CD if the platform supports it",
          ],
          note: "For turnkey websites I build, publishing is already included.",
        },
      ],
    },
  ],
  terms: {
    title: "General terms",
    groups: [
      {
        title: "Revisions",
        items: [
          "The price includes 2 rounds of revisions at the design approval stage",
          "Feedback is sent as one agreed list in each round",
          "Changes to the approved structure, new pages and additional features are quoted separately",
        ],
      },
      {
        title: "Domain and hosting",
        items: [
          "Domain and hosting are not included in the development price",
          "I help you choose, connect and set them up as part of the project",
        ],
      },
      {
        title: "Content",
        items: [
          "Texts, photos and materials are provided by the client",
          "Content preparation, additional images and AI visuals may be quoted separately",
        ],
      },
      {
        title: "After launch",
        items: [
          "I hand over access to the website and connected services",
          "Technical support, content updates and further improvements are not included in the development price and are agreed separately",
        ],
      },
      {
        title: "Additionally",
        items: [
          "Paid subscriptions, licences and third-party services are paid separately",
          "Complex integrations and connecting external services are quoted individually",
          "Features and work outside the agreed project scope are charged additionally",
        ],
      },
    ],
    note: "All additional tasks are agreed separately before work begins. Development time starts once the necessary materials are received and the project structure is approved.",
  },
  cta: {
    title: "Not sure which option fits? Tell me about your task — I’ll help you choose.",
    button: "Discuss a project",
  },
};

// Сербский (латиница, иекавский вариант)
export const pricingSr: PricingContent = {
  eyebrow: "Usluge",
  title: "Cijene",
  intro:
    "Glavni fokus je izrada sajtova po principu „ključ u ruke“: od strukture do objave.",
  hand: "cijene su početne — konačna cijena nakon razgovora o zadatku",
  pricePrefix: "od",
  currency: "€",
  individualLabel: "Cijena po dogovoru",
  includesLabel: "Šta je uključeno",
  addonsLabel: "Dodatne funkcije",
  timeLabel: "Rok",
  payment: {
    title: "Plaćanje i pristupi",
    text: "50% prije početka rada, 50% nakon pokretanja. Nakon pune uplate domen, hosting i kod glase na vas — predajem sve pristupe.",
  },
  download: "Preuzmi cjenovnik PDF",
  pdfHref: "/price/sabina-price-sr.pdf",
  extras: {
    eyebrow: "Dodatno",
    title: "Ne samo sajt",
    intro: "Usluge koje dopunjuju sajt ili rješavaju poseban zadatak.",
  },
  categories: [
    {
      number: "01",
      title: "Izrada sajtova",
      lead: "Glavni pravac",
      items: [
        {
          name: "Sajt-vizitka / Landing stranica",
          priceFrom: 400,
          audience:
            "Za samostalne stručnjake, uslužne djelatnosti i mali biznis.",
          time: "7–10 radnih dana",
          includes: [
            "Sajt od jedne stranice sa promišljenom strukturom",
            "Prilagođena verzija za telefone i tablete",
            "Blokovi o uslugama, prednostima, kontaktima i FAQ — u zavisnosti od zadatka",
            "Forma za upit ili prelazak u messenger",
            "Osnovna tehnička SEO priprema",
            "Provjera i objava sajta",
          ],
        },
        {
          name: "Sajt sa više stranica",
          priceFrom: 750,
          audience:
            "Za kompanije i stručnjake kojima je potrebno detaljno predstaviti više usluga ili oblasti.",
          time: "2–3 sedmice",
          includes: [
            "Do 5 glavnih stranica: početna, usluge, o nama, projekti, kontakt",
            "Promišljena struktura i navigacija",
            "Individualni vizuelni koncept",
            "Izrada u JavaScript / TypeScript / React",
            "Kontakt forme i prelazak u messengere",
            "Osnovna tehnička SEO priprema",
            "Provjera i objava sajta",
          ],
          note: "Dodatne stranice se procjenjuju posebno.",
        },
        {
          name: "Sajt-katalog / Izlog",
          priceFrom: 950,
          audience:
            "Za kompanije kojima je potrebno prikazati proizvode, usluge, objekte ili smještaj.",
          time: "nakon procjene projekta",
          includes: [
            "Katalog sa odjeljcima i kategorijama",
            "Kartice proizvoda, usluga ili objekata",
            "Posebne stranice sa opisom i fotografijama",
            "Forma za upit, narudžbu ili prelazak na kontakt",
            "Prilagođena verzija za mobilne uređaje",
            "Provjera i objava sajta",
          ],
          addons:
            "Filtriranje i pretraga — po dogovoru. Cijena zavisi od složenosti i procjenjuje se posebno.",
          limits: {
            title: "Osnovna cijena — izlog bez",
            items: [
              "Online plaćanja",
              "Korisničkog naloga",
              "Admin panela za samostalno upravljanje sadržajem",
            ],
            note: "Dodavanje ovih funkcija dogovara se posebno i utiče na konačnu cijenu.",
          },
          note: "Rok se određuje nakon procjene strukture i funkcionalnosti projekta.",
        },
        {
          name: "Online prodavnica",
          audience:
            "Za biznis kojem je potreban potpun alat za online prodaju sa katalogom proizvoda i naručivanjem.",
          includesLabel: "Moguće funkcije",
          includes: [
            "Katalog proizvoda i kategorije",
            "Kartice proizvoda sa opisom i fotografijama",
            "Korpa",
            "Naručivanje",
            "Obavještenja o narudžbama na email ili Telegram",
            "Online plaćanje — nakon dogovora o platnom provajderu i tehničkim mogućnostima",
            "Prilagođena verzija za mobilne uređaje",
            "Provjera i objava",
          ],
          note: "Cijena i rok zavise od broja proizvoda, logike naručivanja, platnih integracija i dodatnih zahtjeva.",
        },
      ],
    },
    {
      number: "02",
      title: "Web aplikacije",
      lead: "Jednostavni interaktivni alati",
      sticker: "Alat",
      example: "Primjer: alat za pržionicu kafe sa demo podacima",
      items: [
        {
          name: "Mala web aplikacija",
          priceFrom: 600,
          audience:
            "Kalkulatori, kvizovi, planeri, interaktivni vodiči i mali alati za biznis.",
          includes: [
            "Razgovor o zadatku i korisničkom scenariju",
            "Osmišljavanje logike",
            "Izrada interfejsa u JavaScript / React",
            "Prilagođavanje mobilnim uređajima",
            "Provjera glavnih scenarija",
            "Objava aplikacije",
          ],
          note: "Cijena zavisi od složenosti logike, broja ekrana, čuvanja podataka, eksternih API-ja i serverskog dijela.",
        },
      ],
    },
    {
      number: "03",
      title: "AI sadržaj",
      lead: "Dodatna usluga",
      sticker: "Vizuali",
      example: "Video i kadrovi za Vela demo — Kling AI",
      items: [
        {
          name: "Generisanje slika",
          priceFrom: 70,
          audience: "Mali paket — do 5 slika.",
          includes: [
            "Izbor vizuelnog pravca",
            "Priprema promptova",
            "Generisanje i izbor rezultata",
            "Osnovno prilagođavanje zadatku",
          ],
          note: "Složeno retuširanje i dodatni formati — posebno.",
        },
        {
          name: "Kratki AI video",
          priceFrom: 100,
          audience: "Kratki klipovi uz pomoć AI alata, na primjer Kling.",
          includes: [
            "Razrada ideje",
            "Vizuelni scenario",
            "Generisanje kratkog klipa",
            "Jedan krug izmjena u okviru koncepta",
          ],
          note: "Cijena zavisi od trajanja, broja scena i generisanja. Složena montaža i sinhronizacija — posebno.",
        },
      ],
    },
    {
      number: "04",
      title: "Tehničko podešavanje",
      lead: "Za već gotov sajt",
      sticker: "Pokretanje",
      example: "Primjer: pokretanje sajta na sopstvenom domenu",
      items: [
        {
          name: "Domen, hosting i objava",
          priceFrom: 80,
          audience:
            "Za tehničko pokretanje gotovog sajta ili aplikacije.",
          includes: [
            "Povezivanje domena i podešavanje DNS-a",
            "Podešavanje hostinga ili platforme",
            "Objava i provjera dostupnosti",
            "Osnovni CI/CD, ako platforma to podržava",
          ],
          note: "Za sajtove koje izrađujem po principu „ključ u ruke“ objava je već uključena u cijenu.",
        },
      ],
    },
  ],
  terms: {
    title: "Opšti uslovi",
    groups: [
      {
        title: "Izmjene",
        items: [
          "Cijena uključuje 2 kruga izmjena u fazi usaglašavanja dizajna",
          "Primjedbe se šalju kao jedna usaglašena lista u svakom krugu",
          "Izmjene odobrene strukture, nove stranice i dodatne funkcije procjenjuju se posebno",
        ],
      },
      {
        title: "Domen i hosting",
        items: [
          "Domen i hosting nisu uključeni u cijenu izrade",
          "Pomažem pri izboru, povezivanju i podešavanju u okviru projekta",
        ],
      },
      {
        title: "Sadržaj",
        items: [
          "Tekstove, fotografije i materijale obezbjeđuje klijent",
          "Priprema sadržaja, dodatne slike i AI vizuali mogu se procijeniti posebno",
        ],
      },
      {
        title: "Nakon pokretanja",
        items: [
          "Klijentu predajem pristupe sajtu i povezanim servisima",
          "Tehnička podrška, ažuriranje sadržaja i dorade nisu uključeni u cijenu izrade i dogovaraju se posebno",
        ],
      },
      {
        title: "Dodatno",
        items: [
          "Plaćene pretplate, licence i servisi trećih strana plaćaju se posebno",
          "Složene integracije i povezivanje eksternih servisa procjenjuju se pojedinačno",
          "Funkcije i radovi koji nisu predviđeni dogovorenim obimom projekta naplaćuju se dodatno",
        ],
      },
    ],
    note: "Svi dodatni zadaci dogovaraju se posebno prije početka rada. Rok izrade računa se od prijema potrebnih materijala i usaglašavanja strukture projekta.",
  },
  cta: {
    title: "Niste sigurni koja opcija vam odgovara? Opišite zadatak — pomoći ću vam da izaberete.",
    button: "Dogovorimo projekat",
  },
};

// все языки — хук usePricing() выбирает нужный
export const pricing: Record<Lang, PricingContent> = {
  ru: pricingRu,
  en: pricingEn,
  sr: pricingSr,
};