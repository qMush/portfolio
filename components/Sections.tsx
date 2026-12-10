import { services, site, whatsappLink, telegramLink } from "@/lib/site";

const h2 = "text-[2.75rem] leading-none font-semibold tracking-[-0.04em] sm:text-[5rem]";

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-36">
        <h2 className={h2}>Цены</h2>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {services.map((s) => (
            <div key={s.name} className="flex flex-col rounded-3xl border border-line bg-card p-7 sm:p-9">
              <h3 className="text-2xl font-semibold">{s.name}</h3>
              <p className="mt-3 text-lg leading-relaxed text-muted">{s.for}</p>
              <p className="mt-auto flex items-baseline gap-3 pt-10">
                <span className="text-4xl font-semibold tracking-[-0.03em]">{s.price}</span>
                {s.oldPrice && <s className="text-lg text-muted">{s.oldPrice}</s>}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-muted">
          <span className="text-cobalt">Первым трём клиентам цена ниже</span> в обмен на честный отзыв.
          Мобильная версия, домен и запуск входят в цену.
        </p>
      </div>
    </section>
  );
}

const steps = [
  { title: "Бриф", text: "Пара минут на вопросы о бизнесе." },
  { title: "План и цена", text: "Разделы, срок и точная стоимость." },
  { title: "Сайт по ссылке", text: "Смотрите с телефона и правите." },
  { title: "Запуск", text: "Домен, заявки, всё работает." },
];

export function Process() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-36">
        <h2 className={h2}>Как работаем</h2>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-white/20 pt-6">
              <span className="font-mono text-sm text-cobalt tabular-nums">0{i + 1}</span>
              <h3 className="mt-4 text-2xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-lg text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden border-t border-line">
      {/* мягкое неоновое свечение */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1/2 left-1/2 h-[80vmax] w-[80vmax] -translate-x-1/2 rounded-full bg-cobalt/15 blur-[140px]"
      />
      <div className="relative mx-auto max-w-[1320px] px-5 py-28 sm:px-8 sm:py-40">
        <h2 className="max-w-[14ch] text-[3rem] leading-[0.95] font-semibold tracking-[-0.045em] sm:text-[6rem]">
          Ваш сайт <span className="text-cobalt">следующий</span>
        </h2>
        <p className="mt-8 max-w-[44ch] text-xl leading-relaxed text-muted">
          Работаю сам, без менеджеров: вы общаетесь напрямую со мной. Отвечаю в течение дня.
        </p>
        <div className="mt-12 flex flex-wrap gap-3">
          <a
            href="/brief/"
            className="rounded-full bg-cobalt px-8 py-4 text-lg font-semibold text-night transition-colors hover:bg-cobalt-deep"
          >
            Заполнить бриф
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/20 px-8 py-4 text-lg font-medium transition-colors hover:border-white"
          >
            WhatsApp
          </a>
          {site.telegram && (
            <a
              href={telegramLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-8 py-4 text-lg font-medium transition-colors hover:border-white"
            >
              Telegram
            </a>
          )}
        </div>
        {site.email && (
          <a href={`mailto:${site.email}`} className="mt-8 inline-block text-lg text-muted hover:text-white">
            {site.email}
          </a>
        )}
      </div>
      <div className="relative mx-auto flex max-w-[1320px] flex-wrap justify-between gap-2 border-t border-line px-5 py-6 text-sm text-muted sm:px-8">
        <span>
          {site.name}, {new Date().getFullYear()}
        </span>
        <span>Сайты для бизнеса по всему Казахстану</span>
      </div>
    </section>
  );
}
