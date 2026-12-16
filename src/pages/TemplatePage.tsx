import { useState, type ComponentType } from "react";
import { Link, useParams } from "react-router-dom";
import { localePath, useLang, type Lang } from "@/lib/lang-context";
import type { TemplateContent } from "@/lib/types";
import { contacts } from "@/lib/contacts";
import { Sticker } from "@/components/ui/Sticker";
import { Header } from "@/components/blocks/Header";
import { Hero } from "@/components/blocks/Hero";
import { ServicesGrid } from "@/components/blocks/ServicesGrid";
import { ContactCTA } from "@/components/blocks/ContactCTA";
import { Footer } from "@/components/blocks/Footer";
import { RentalPage } from "@/templates/rental-1/RentalPage";
import { TennisPage } from "@/templates/tennis-1/TennisPage";
import { CoffeePage } from "@/templates/coffee-1/CoffeePage";

const registry: Record<string, TemplateContent> = {};

const customPages: Record<string, ComponentType> = {
  "rental-1": RentalPage,
  "tennis-1": TennisPage,
  "coffee-1": CoffeePage,
};

// кнопки под шаблоном на языке сайта
const BAR: Record<Lang, { back: string; order: string }> = {
  ru: { back: "Каталог", order: "Хочу такой сайт" },
  en: { back: "Catalog", order: "I want a site like this" },
  sr: { back: "Katalog", order: "Želim ovakav sajt" },
};

// кнопки внизу шаблона — в том же стиле, что и на главной
function TemplateBar() {
  const { lang } = useLang();
  const [active, setActive] = useState(false);
  const t = BAR[lang];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center gap-3 px-3 *:pointer-events-auto">
      <Link
        to={localePath(lang, "/")}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <Sticker tone="ink" shape="b" tilt="rotate-2" active={active} solid>
          ← {t.back}
        </Sticker>
      </Link>
      <Sticker
        href={contacts[0].href}
        tone="accent"
        shape="a"
        tilt="-rotate-3"
        solid
      >
        {t.order}
      </Sticker>
    </div>
  );
}

export function TemplatePage() {
  const { templateId } = useParams<{ templateId: string }>();
  const key = templateId ?? "";
  const CustomPage = customPages[key];
  const content = registry[key];
  const isInsideFrame = window.self !== window.top;

  if (!CustomPage && !content) {
    return <div className="p-12">Шаблон не найден</div>;
  }

  return (
    <div className={isInsideFrame ? "" : "pb-24"}>
      {CustomPage ? (
        <CustomPage />
      ) : (
        <>
          <Header
            businessName={content.businessName}
            ctaLabel={content.ctaLabel}
            ctaHref={content.ctaHref}
          />
          <Hero
            tagline={content.tagline}
            subtext={content.heroSubtext}
            ctaLabel={content.ctaLabel}
            ctaHref={content.ctaHref}
          />
          <ServicesGrid services={content.services} />
          <ContactCTA ctaLabel={content.ctaLabel} ctaHref={content.ctaHref} />
          <Footer businessName={content.businessName} />
        </>
      )}

      {!isInsideFrame && <TemplateBar />}
    </div>
  );
}
