import { useEffect } from "react";
import { HREFLANG, LANGS, localePath, useLang } from "./lang-context";

const SITE = "https://sabinalab.me";

type Seo = {
  title: string;
  description: string;
  path: string; // адрес страницы без языка: "/" или "/privacy"
};

// найти тег в <head> или создать новый
function setTag(selector: string, tag: string, attrs: Record<string, string>) {
  const el =
    document.head.querySelector(selector) ??
    document.head.appendChild(document.createElement(tag));
  Object.entries(attrs).forEach(([name, value]) =>
    el.setAttribute(name, value),
  );
  return el;
}

const url = (path: string) => `${SITE}${path}`;

// Заголовок, описание и ссылки на другие языки — для Google, Bing и ИИ-поиска
export function useSeo({ title, description, path }: Seo) {
  const { lang } = useLang();

  useEffect(() => {
    const pageUrl = url(localePath(lang, path));

    document.title = title;
    setTag('meta[name="description"]', "meta", {
      name: "description",
      content: description,
    });
    setTag('meta[property="og:title"]', "meta", {
      property: "og:title",
      content: title,
    });
    setTag('meta[property="og:description"]', "meta", {
      property: "og:description",
      content: description,
    });
    setTag('meta[property="og:url"]', "meta", {
      property: "og:url",
      content: pageUrl,
    });

    const links = [
      // основной адрес этой страницы
      setTag('link[rel="canonical"]', "link", {
        rel: "canonical",
        href: pageUrl,
      }),
      // та же страница на других языках
      ...LANGS.map((l) =>
        setTag(`link[hreflang="${HREFLANG[l]}"]`, "link", {
          rel: "alternate",
          hreflang: HREFLANG[l],
          href: url(localePath(l, path)),
        }),
      ),
      // для всех остальных языков — английская версия
      setTag('link[hreflang="x-default"]', "link", {
        rel: "alternate",
        hreflang: "x-default",
        href: url(localePath("en", path)),
      }),
    ];

    // при переходе в шаблон эти ссылки уже не нужны
    return () => links.forEach((link) => link.remove());
  }, [title, description, path, lang]);
}
