const services = ["Сайты", "Лендинги", "Визитки", "Каталоги"];
const band = [...services, ...services, ...services];

export function Hero() {
  return (
    <section>
      <p className="sr-only">Услуги: {services.join(", ")}</p>
      <div aria-hidden="true" className="overflow-hidden bg-accent py-4 text-paper">
        <div className="flex w-max animate-[marquee_30s_linear_infinite] whitespace-nowrap font-display text-[26px] uppercase tracking-wide motion-reduce:animate-none md:text-[30px]">
          {[...band, ...band].map((service, i) => (
            <span key={i} className="flex items-center">
              {service}
              <span className="mx-5">✳</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}