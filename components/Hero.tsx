import Phone from "@/components/Phone";
import { site, works, whatsappLink } from "@/lib/site";

// Сдвиг телефонов по вертикали на десктопе — «живая» неровная линия
const OFFSET = ["lg:translate-y-10", "lg:translate-y-0", "lg:translate-y-16", "lg:translate-y-4", "lg:translate-y-12"];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-cobalt text-white">
      <header className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:h-20 sm:px-8">
        <a href="#top" className="text-lg font-semibold tracking-[-0.02em]">
          {site.name}
        </a>
        <nav className="flex items-center gap-6 text-[0.95rem]">
          <a href="#works" className="hidden text-white/80 hover:text-white sm:inline">
            Работы
          </a>
          <a href="#services" className="hidden text-white/80 hover:text-white sm:inline">
            Услуги
          </a>
          <a href="#about" className="hidden text-white/80 hover:text-white sm:inline">
            Обо мне
          </a>
          <a href="/brief/" className="hidden text-white/80 hover:text-white sm:inline">
            Бриф
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-4 py-2 font-medium text-night transition-colors hover:bg-sun"
          >
            Написать
          </a>
        </nav>
      </header>

      <div className="mx-auto grid max-w-[1320px] gap-8 px-5 pt-8 sm:px-8 sm:pt-12 lg:grid-cols-12 lg:items-end lg:pt-16">
        <h1 className="text-[2.75rem] leading-[0.98] font-bold tracking-[-0.045em] text-balance sm:text-[4.25rem] lg:col-span-8 lg:text-[6.25rem]">
          Сайты, которые хочется листать
        </h1>
        <div className="lg:col-span-4 lg:pb-3">
          <p className="max-w-[40ch] text-lg leading-relaxed text-white/80">
            Ваши клиенты ищут вас с телефона. Я делаю сайт, после которого они пишут вам, а не
            конкурентам: понятный, быстрый, с заявками прямо в WhatsApp.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-sun px-6 py-3.5 font-semibold text-night transition-colors hover:bg-white"
            >
              Написать в WhatsApp
            </a>
            <a
              href="#works"
              className="rounded-full border border-white/30 px-6 py-3.5 font-medium transition-colors hover:border-white"
            >
              Смотреть работы
            </a>
          </div>
        </div>
      </div>

      {/* Телефоны: на мобильных — лента со свайпом, на десктопе — ряд */}
      <div className="phones-scroll mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-10 sm:mt-16 sm:px-8 lg:mx-auto lg:max-w-[1320px] lg:snap-none lg:justify-between lg:gap-[2.2vw] lg:overflow-visible lg:pb-24">
        {works.map((w, i) => (
          <a
            key={w.slug}
            href={w.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Открыть сайт «${w.name}», ${w.kind.toLowerCase()}`}
            className={`group w-[58vw] max-w-[250px] shrink-0 snap-center sm:w-[34vw] lg:w-auto lg:max-w-none lg:flex-1 ${OFFSET[i]}`}
          >
            <div className="transition-transform duration-500 group-hover:-translate-y-2 motion-reduce:transition-none">
              <Phone slug={w.slug} name={w.name} eager={i < 2} />
            </div>
            <p className="mt-4 text-center text-[0.95rem] text-white/75 group-hover:text-white">
              {w.kind}
            </p>
          </a>
        ))}
      </div>

      <p className="mx-auto max-w-[1320px] px-5 pb-12 text-sm text-white/60 sm:px-8 lg:-mt-8">
        Это мои демо-проекты, они листаются прямо здесь. Нажмите на телефон, чтобы открыть сайт.
      </p>
    </section>
  );
}
