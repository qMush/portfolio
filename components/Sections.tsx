import { services, site, whatsappLink, telegramLink } from "@/lib/site";

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-t border-line bg-card">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
        <h2 className="text-3xl font-semibold tracking-[-0.02em] sm:text-[2.6rem]">Что я делаю</h2>
        <div className="mt-10 grid gap-x-10 sm:mt-14 md:grid-cols-3">
          {services.map((s) => (
            <div key={s.name} className="border-t border-ink py-7">
              <h3 className="text-xl font-semibold">{s.name}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.for}</p>
              <ul className="mt-5 space-y-2 text-[0.95rem]">
                {s.includes.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <p className="mt-6 flex items-baseline gap-3">
                <span className="text-xl font-semibold">{s.price}</span>
                {s.oldPrice && <s className="text-muted">{s.oldPrice}</s>}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 max-w-[64ch] space-y-2 text-muted">
          <p>
            <span className="font-medium text-sun">Первым трём клиентам цена ниже</span> в обмен на
            честный отзыв о работе.
          </p>
          <p>
            В любой вариант входят адаптация под телефон, подключение домена и помощь с запуском.
            Поддержка после запуска: 10 000 ₸ в месяц. Домен (.kz, около 3–5 тысяч ₸ в год)
            оформляется на вас.
          </p>
        </div>
      </div>
    </section>
  );
}

const steps = [
  {
    title: "Вы пишете",
    text: "Расскажите, что у вас за бизнес и что должен делать сайт: в WhatsApp, голосовым или через короткий бриф.",
  },
  {
    title: "Я предлагаю план и цену",
    text: "Какие будут разделы, сколько стоит и когда будет готово. Без скрытых доплат.",
  },
  {
    title: "Делаю и показываю",
    text: "Сайт открывается по ссылке уже в процессе. Вы смотрите с телефона и говорите, что поправить.",
  },
  {
    title: "Запускаю",
    text: "Подключаю домен, проверяю заявки и показываю, как поменять цены и контакты.",
  },
];

export function Process() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
        <h2 className="text-3xl font-semibold tracking-[-0.02em] sm:text-[2.6rem]">Как работаем</h2>
        <ol className="mt-10 grid gap-8 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="text-5xl font-semibold tracking-[-0.04em] text-sun tabular-nums">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto grid max-w-[1240px] gap-6 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12">
        <h2 className="text-3xl font-semibold tracking-[-0.02em] sm:text-[2.6rem] lg:col-span-5">
          Обо мне
        </h2>
        <div className="max-w-[60ch] space-y-5 text-lg leading-relaxed lg:col-span-7">
          <p>
            Меня зовут {site.person}. Я делаю сайты для небольших бизнесов: тех, кому нужен не
            шаблон с конструктора, а сайт, который выглядит как их собственный и приводит клиентов.
          </p>
          <p>
            Работаю на тех же технологиях, что и крупные компании, поэтому сайты быстро открываются
            даже на слабом мобильном интернете. А заявки приходят туда, где вы и так сидите
            весь день: в WhatsApp или Telegram.
          </p>
          <p className="text-muted">
            Работаю сам, без менеджеров и посредников. Вы общаетесь напрямую с тем, кто делает ваш
            сайт, поэтому правки вносятся быстро.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 bg-cobalt text-white">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 sm:py-28">
        <h2 className="max-w-[16ch] text-[2.4rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-[4rem]">
          Расскажите про ваш бизнес
        </h2>
        <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-white/70">
          Напишите, чем вы занимаетесь и есть ли сейчас сайт. Отвечу в течение дня и предложу, как
          это может выглядеть.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="/brief/"
            className="rounded-full bg-white px-6 py-3.5 font-semibold text-night transition-colors hover:bg-sun"
          >
            Заполнить бриф
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-sun px-6 py-3.5 font-semibold text-night transition-colors hover:bg-white"
          >
            WhatsApp
          </a>
          {site.telegram && (
          <a
            href={telegramLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/25 px-6 py-3.5 font-medium transition-colors hover:border-white"
          >
            Telegram
          </a>
          )}
          {site.email && (
          <a
            href={`mailto:${site.email}`}
            className="rounded-full border border-white/25 px-6 py-3.5 font-medium transition-colors hover:border-white"
          >
            {site.email}
          </a>
          )}
        </div>
      </div>
      <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-2 border-t border-white/15 px-5 py-6 text-sm text-white/60 sm:px-8">
        <span>
          {site.name}, {new Date().getFullYear()}
        </span>
        <span>Сайты для малого бизнеса</span>
      </div>
    </section>
  );
}
