import type { Lang } from "@/lib/lang-context";

export type PrivacySection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
  after?: string[]; // абзацы после списка
};

export type PrivacyContent = {
  seoTitle: string;
  back: string;
  title: string;
  updated: string;
  intro: string;
  sections: PrivacySection[];
};

// почта для вопросов о данных — в тексте становится ссылкой
export const PRIVACY_EMAIL = "sabinabatrakova@gmail.com";

const privacyRu: PrivacyContent = {
  seoTitle: "Политика конфиденциальности — Sabina",
  back: "На главную",
  title: "Политика конфиденциальности",
  updated: "Редакция от 10 декабря 2026 года",
  intro:
    "Эта политика объясняет, какие персональные данные собирает сайт, зачем они нужны и как вы можете ими управлять. Она составлена с учётом законодательства Черногории о защите персональных данных и Общего регламента ЕС по защите данных (GDPR).",
  sections: [
    {
      title: "Кто обрабатывает данные",
      paragraphs: [
        "Оператор персональных данных — VKS – GROUP DOO, PIB 03544486, адрес: ул. XVI, локал 7, Будва, Черногория. Представитель — Сабина Батракова.",
        `По всем вопросам о ваших данных пишите на ${PRIVACY_EMAIL}.`,
      ],
    },
    {
      title: "Какие данные мы получаем",
      items: [
        "Контакт, который вы указываете в форме заявки (Telegram или email), и отметку, из какого блока сайта отправлена заявка.",
        "Сообщения и контактные данные, если вы сами пишете в Telegram, WhatsApp, Viber или на почту.",
        "Технические данные — IP-адрес, тип браузера, время запроса, — которые хостинг автоматически записывает в служебные журналы.",
      ],
      after: [
        "Мы не просим указывать в форме ничего, кроме способа связи, и не собираем особые категории данных.",
      ],
    },
    {
      title: "Зачем и на каком основании",
      items: [
        "Чтобы ответить на заявку и обсудить проект — это действия по вашему запросу до заключения договора.",
        "Чтобы исполнить договор, если мы начнём работу, и выполнить обязанности по бухгалтерскому и налоговому учёту.",
        "Чтобы сайт работал надёжно и был защищён от злоупотреблений — это наш законный интерес.",
      ],
      after: [
        "Мы не используем ваши данные для рассылок и рекламы и не принимаем решений о вас автоматически.",
      ],
    },
    {
      title: "Сколько мы храним данные",
      items: [
        "Заявки, после которых договор не заключён, — не дольше 12 месяцев с последнего контакта.",
        "Данные по заключённым договорам — столько, сколько требует законодательство Черногории о бухгалтерском учёте и налогах.",
        "Служебные журналы хостинга — в сроки, установленные Netlify.",
      ],
    },
    {
      title: "Кому передаются данные",
      items: [
        "Netlify, Inc. (США) — хостинг сайта и хранение заявок из формы. Netlify обрабатывает данные по нашему поручению на основании договора об обработке данных.",
        "Telegram, WhatsApp, Viber или почтовый сервис — только если вы сами выбираете этот способ связи. На их обработку распространяются их собственные правила.",
      ],
      after: [
        "Мы не продаём ваши данные и не передаём их третьим лицам для их собственных целей. Поскольку Netlify работает из США, данные могут передаваться за пределы Черногории; мы пользуемся поставщиком, который обязуется применять надлежащие меры защиты.",
      ],
    },
    {
      title: "Cookies и хранилище браузера",
      paragraphs: [
        "Сайт не использует cookies для аналитики или рекламы и не подключает сервисы отслеживания. Выбранный язык сохраняется в хранилище вашего браузера (localStorage) только для удобства и на сервер не передаётся. Шрифты загружаются с нашего же сайта, а не со сторонних серверов.",
      ],
    },
    {
      title: "Ваши права",
      items: [
        "узнать, обрабатываем ли мы ваши данные, и получить их копию;",
        "исправить неточные данные;",
        "потребовать удаления данных;",
        "ограничить обработку или возразить против неё;",
        "получить данные в удобном формате для передачи другому оператору;",
        "отозвать согласие, если обработка основана на согласии.",
      ],
      after: [
        `Чтобы воспользоваться правом, напишите на ${PRIVACY_EMAIL}. Мы ответим в течение одного месяца.`,
      ],
    },
    {
      title: "Куда пожаловаться",
      paragraphs: [
        "Если вы считаете, что ваши данные обрабатываются с нарушением, вы можете подать жалобу в Агентство по защите персональных данных и свободному доступу к информации Черногории (Agencija za zaštitu ličnih podataka i slobodan pristup informacijama, Подгорица). Жители ЕС также могут обратиться в надзорный орган своей страны.",
      ],
    },
    {
      title: "Изменения политики",
      paragraphs: [
        "Мы можем обновлять эту политику. Актуальная версия всегда опубликована на этой странице с датой последней редакции.",
      ],
    },
  ],
};

const privacyEn: PrivacyContent = {
  seoTitle: "Privacy policy — Sabina",
  back: "Back to home",
  title: "Privacy policy",
  updated: "Last updated: 10 December 2026",
  intro:
    "This policy explains what personal data this website collects, why it is needed and how you can control it. It is based on Montenegrin personal data protection law and the EU General Data Protection Regulation (GDPR).",
  sections: [
    {
      title: "Who processes your data",
      paragraphs: [
        "The data controller is VKS – GROUP DOO (LLC), Tax ID (PIB) 03544486, address: ul. XVI, Lokal br. 7, Budva, Montenegro, represented by Sabina Batrakova.",
        `For any questions about your data, write to ${PRIVACY_EMAIL}.`,
      ],
    },
    {
      title: "What data we receive",
      items: [
        "The contact you enter in the request form (Telegram or email) and a note of which section of the site the request was sent from.",
        "Messages and contact details if you write to us yourself via Telegram, WhatsApp, Viber or email.",
        "Technical data — IP address, browser type, time of request — that the hosting provider automatically records in server logs.",
      ],
      after: [
        "The form asks only for a way to contact you, and we do not collect special categories of data.",
      ],
    },
    {
      title: "Why and on what legal basis",
      items: [
        "To reply to your request and discuss your project — steps taken at your request before entering into a contract.",
        "To perform the contract if we start working together, and to meet accounting and tax obligations.",
        "To keep the website reliable and protected against abuse — our legitimate interest.",
      ],
      after: [
        "We do not use your data for newsletters or advertising, and we do not make automated decisions about you.",
      ],
    },
    {
      title: "How long we keep data",
      items: [
        "Requests that did not lead to a contract — no longer than 12 months after the last contact.",
        "Data related to signed contracts — as long as required by Montenegrin accounting and tax law.",
        "Hosting server logs — for the periods set by Netlify.",
      ],
    },
    {
      title: "Who receives your data",
      items: [
        "Netlify, Inc. (USA) — website hosting and storage of form submissions. Netlify processes data on our behalf under a data processing agreement.",
        "Telegram, WhatsApp, Viber or your email provider — only if you choose that way to contact us. Their own policies apply to their processing.",
      ],
      after: [
        "We do not sell your data or share it with third parties for their own purposes. As Netlify operates from the USA, data may be transferred outside Montenegro; we use a provider that commits to appropriate safeguards.",
      ],
    },
    {
      title: "Cookies and browser storage",
      paragraphs: [
        "This website does not use cookies for analytics or advertising and does not include tracking services. Your selected language is saved in your browser’s storage (localStorage) for convenience only and is not sent to the server. Fonts are loaded from this website, not from third-party servers.",
      ],
    },
    {
      title: "Your rights",
      items: [
        "to find out whether we process your data and get a copy of it;",
        "to correct inaccurate data;",
        "to request erasure of your data;",
        "to restrict or object to processing;",
        "to receive your data in a portable format;",
        "to withdraw consent where processing is based on consent.",
      ],
      after: [
        `To exercise any of these rights, write to ${PRIVACY_EMAIL}. We will reply within one month.`,
      ],
    },
    {
      title: "How to complain",
      paragraphs: [
        "If you believe your data is processed unlawfully, you can lodge a complaint with the Montenegrin Agency for Personal Data Protection and Free Access to Information (Agencija za zaštitu ličnih podataka i slobodan pristup informacijama, Podgorica). EU residents can also contact the supervisory authority in their own country.",
      ],
    },
    {
      title: "Changes to this policy",
      paragraphs: [
        "We may update this policy. The current version is always published on this page with the date of the last update.",
      ],
    },
  ],
};

// Сербский (латиница, иекавский вариант)
const privacySr: PrivacyContent = {
  seoTitle: "Politika privatnosti — Sabina",
  back: "Na početnu",
  title: "Politika privatnosti",
  updated: "Verzija od 10. decembra 2026.",
  intro:
    "Ova politika objašnjava koje lične podatke sajt prikuplja, zašto su potrebni i kako njima možete upravljati. Usklađena je sa propisima Crne Gore o zaštiti podataka o ličnosti i Opštom uredbom EU o zaštiti podataka (GDPR).",
  sections: [
    {
      title: "Ko obrađuje podatke",
      paragraphs: [
        "Rukovalac podacima je „VKS – GROUP“ DOO, PIB 03544486, adresa: ul. XVI, lokal br. 7, Budva, Crna Gora, koje zastupa Sabina Batrakova.",
        `Za sva pitanja o vašim podacima pišite na ${PRIVACY_EMAIL}.`,
      ],
    },
    {
      title: "Koje podatke dobijamo",
      items: [
        "Kontakt koji unesete u formu za upit (Telegram ili email) i oznaku iz kog dijela sajta je upit poslat.",
        "Poruke i kontakt podatke ako nam sami pišete putem Telegrama, WhatsAppa, Vibera ili emaila.",
        "Tehničke podatke — IP adresu, vrstu pregledača, vrijeme zahtjeva — koje hosting automatski bilježi u serverske zapise.",
      ],
      after: [
        "U formi tražimo samo način da vas kontaktiramo i ne prikupljamo posebne kategorije podataka.",
      ],
    },
    {
      title: "Zašto i na kom osnovu",
      items: [
        "Da odgovorimo na vaš upit i razgovaramo o projektu — radnje na vaš zahtjev prije zaključenja ugovora.",
        "Da izvršimo ugovor ako počnemo saradnju i ispunimo računovodstvene i poreske obaveze.",
        "Da sajt radi pouzdano i bude zaštićen od zloupotrebe — naš legitimni interes.",
      ],
      after: [
        "Vaše podatke ne koristimo za slanje newslettera ni za reklame i ne donosimo automatizovane odluke o vama.",
      ],
    },
    {
      title: "Koliko dugo čuvamo podatke",
      items: [
        "Upite nakon kojih nije zaključen ugovor — najduže 12 mjeseci od posljednjeg kontakta.",
        "Podatke o zaključenim ugovorima — onoliko koliko zahtijevaju propisi Crne Gore o računovodstvu i porezima.",
        "Serverske zapise hostinga — u rokovima koje određuje Netlify.",
      ],
    },
    {
      title: "Kome se podaci prenose",
      items: [
        "Netlify, Inc. (SAD) — hosting sajta i čuvanje upita iz forme. Netlify obrađuje podatke po našem nalogu na osnovu ugovora o obradi podataka.",
        "Telegram, WhatsApp, Viber ili vaš email servis — samo ako sami izaberete taj način kontakta. Na njihovu obradu primjenjuju se njihova pravila.",
      ],
      after: [
        "Vaše podatke ne prodajemo i ne ustupamo trećim licima za njihove sopstvene svrhe. Pošto Netlify posluje iz SAD, podaci se mogu prenositi van Crne Gore; koristimo dobavljača koji se obavezuje na odgovarajuće mjere zaštite.",
      ],
    },
    {
      title: "Kolačići i skladište pregledača",
      paragraphs: [
        "Sajt ne koristi kolačiće za analitiku ni reklame i ne uključuje servise za praćenje. Izabrani jezik čuva se u skladištu vašeg pregledača (localStorage) samo radi lakšeg korišćenja i ne šalje se na server. Fontovi se učitavaju sa našeg sajta, a ne sa servera trećih strana.",
      ],
    },
    {
      title: "Vaša prava",
      items: [
        "da saznate da li obrađujemo vaše podatke i dobijete njihovu kopiju;",
        "da ispravite netačne podatke;",
        "da zatražite brisanje podataka;",
        "da ograničite obradu ili joj se usprotivite;",
        "da dobijete podatke u prenosivom formatu;",
        "da povučete saglasnost ako se obrada zasniva na saglasnosti.",
      ],
      after: [
        `Da biste ostvarili neko od ovih prava, pišite na ${PRIVACY_EMAIL}. Odgovorićemo u roku od mjesec dana.`,
      ],
    },
    {
      title: "Kome se možete žaliti",
      paragraphs: [
        "Ako smatrate da se vaši podaci obrađuju nezakonito, možete podnijeti pritužbu Agenciji za zaštitu ličnih podataka i slobodan pristup informacijama (Podgorica). Stanovnici EU mogu se obratiti i nadzornom organu u svojoj zemlji.",
      ],
    },
    {
      title: "Izmjene politike",
      paragraphs: [
        "Ovu politiku možemo ažurirati. Važeća verzija uvijek je objavljena na ovoj stranici sa datumom posljednje izmjene.",
      ],
    },
  ],
};

export const privacy: Record<Lang, PrivacyContent> = {
  ru: privacyRu,
  en: privacyEn,
  sr: privacySr,
};
