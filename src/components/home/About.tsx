import { Reveal } from "@/components/home/Reveal";
import { WordsReveal } from "@/components/home/WordsReveal";

const photo = {
  src: "/sabina-catalog-site.webp",
  alt: "Сабина, веб-разработчик",
  caption: "",
};

export function About() {
  return (
    <section id="about" className="scroll-mt-16 px-7 py-24 md:py-32">
      <div className="mx-auto max-w-[960px]">
        <Reveal>
          <p className="font-display text-xs font-medium uppercase tracking-[0.08em]">
            Обо мне
          </p>
        </Reveal>

        <div className="mt-8 md:mt-10 md:flex md:items-start md:gap-16">
          <div className="mb-12 shrink-0 md:mb-0">
            <Reveal>
              <div className="relative ml-4 w-[170px] -rotate-3 border border-dashed border-steel bg-paper p-2 pb-10 transition-transform duration-500 ease-out motion-safe:hover:-translate-y-2 motion-safe:hover:rotate-[2deg] md:ml-0 md:w-[260px]">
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
            <Reveal>
              <h2 className="font-serif text-[30px] leading-[1.08] tracking-tight md:text-[38px]">
                Создаю сайты, в которых идея встречается с системой
              </h2>
            </Reveal>

            <div className="mt-6 space-y-4 font-serif text-[16px] leading-[1.65]">
              <Reveal delay={200}>
                <p>
                  Меня зовут Сабина. Я веб-разработчик с инженерным мышлением
                  и вниманием к визуальной составляющей.
                </p>
              </Reveal>
              <Reveal delay={260}>
                <p>
                  Больше десяти лет я работала инженером на крупных
                  производствах. Этот опыт научил меня видеть за отдельными
                  задачами целую систему: анализировать, выстраивать логику,
                  продумывать детали и находить решения.
                </p>
              </Reveal>
              <Reveal delay={320}>
                <p>
                  Сегодня я применяю этот подход в веб-разработке. Создаю сайты
                  для малого бизнеса: лендинги, сайты-визитки и каталоги.
                </p>
              </Reveal>
              <Reveal delay={380}>
                <p>
                  Для меня хороший сайт — это не просто визуальная оболочка.
                  Это продуманная структура, понятная навигация
                  и функциональность, которая отвечает задачам бизнеса
                  и потребностям его клиентов.
                </p>
              </Reveal>
            </div>

            <div className="mt-8">
              <WordsReveal
                text="Мой подход — соединять логику, эстетику и функциональность, чтобы ваша идея обрела правильную форму."
                className="font-hand text-[30px] font-medium leading-[1.1] md:text-[34px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}