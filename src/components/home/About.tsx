import { Reveal } from "@/components/home/Reveal";
import { WordsReveal } from "@/components/home/WordsReveal";
import { useHome } from "@/lib/useContent";

const PHOTO_SRC = "/sabina-catalog-site.webp";

// маленький заголовок: «Основной стек», «Сертификаты», «Мой подход»
const LABEL =
  "font-display text-xs font-medium uppercase tracking-[0.08em] text-muted";

export function About() {
  const t = useHome().about;
  const photo = { src: PHOTO_SRC, alt: t.photoAlt, caption: t.photoCaption };

  return (
    <section id="about" className="scroll-mt-16 px-7 py-24 md:py-32">
      <div className="mx-auto max-w-[960px]">
        <Reveal className="text-center">
          <p className="font-display text-xs font-medium uppercase tracking-[0.08em]">
            {t.eyebrow}
          </p>
          <h2 className="mx-auto mt-3 max-w-[900px] font-display text-[40px] font-semibold uppercase leading-[0.92] md:text-[56px]">
            {t.title}
          </h2>
        </Reveal>

        <div className="mt-14 md:flex md:items-start md:gap-16">
          <div className="mb-12 flex shrink-0 justify-center md:mb-0 md:block">
            <Reveal>
              <div className="relative w-[200px] -rotate-3 border border-dashed border-steel bg-paper p-2 pb-10 transition-transform duration-500 ease-out motion-safe:hover:-translate-y-2 motion-safe:hover:rotate-[2deg] md:w-[260px]">
                {photo.src ? (
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={800}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="aspect-square w-full object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex aspect-square w-full items-center justify-center bg-line font-display text-[11px] font-medium uppercase tracking-[0.08em] text-muted"
                  >
                    Фото
                  </div>
                )}

                {photo.caption && (
                  <p className="absolute inset-x-2 bottom-1.5 text-center font-hand text-[22px] font-medium leading-none">
                    {photo.caption}
                  </p>
                )}
              </div>
            </Reveal>
          </div>

          <div className="max-w-[560px]">
            <div className="space-y-4 font-hand text-[23px] leading-[1.35]">
              {t.paragraphs.map((paragraph, i) => (
                <Reveal key={paragraph} delay={200 + i * 60}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            {/* стек и сертификаты — под одной линией */}
            <Reveal delay={460}>
              <div className="mt-8 space-y-6 border-t border-line pt-5">
                <div>
                  <p className={LABEL}>{t.stackTitle}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {t.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border-[1.5px] border-ink px-3.5 py-1 font-display text-[13px] uppercase tracking-[0.06em]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* сертификаты: ссылки на проверку на сайте RS School */}
                <div>
                  <p className={LABEL}>{t.certificatesTitle}</p>
                  <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2 font-lead text-[17px]">
                    {t.certificates.map((cert) => (
                      <li key={cert.href}>
                        <a
                          href={cert.href}
                          target="_blank"
                          rel="noreferrer"
                          className="border-b border-ink pb-0.5 transition-colors hover:border-accent hover:text-accent"
                        >
                          {cert.title} ↗
                        </a>
                        <span className="ml-2 text-muted">{cert.date}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* мой подход */}
            <div className="mt-10">
              <p className={LABEL}>{t.approachTitle}</p>
              <WordsReveal
                text={t.hand}
                className="mt-3 font-hand text-[30px] font-medium leading-[1.1] text-steel md:text-[34px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}