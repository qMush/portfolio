import { works } from "@/lib/site";

export default function Works() {
  return (
    <section id="works" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1240px] px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="grid gap-4 sm:grid-cols-12">
          <h2 className="text-3xl font-semibold tracking-[-0.02em] sm:col-span-5 sm:text-[2.6rem]">
            Работы
          </h2>
          <p className="max-w-[52ch] leading-relaxed text-muted sm:col-span-7">
            Так может выглядеть сайт вашего бизнеса. Каждый работает по-настоящему: открывается по
            ссылке, листается с телефона, кнопки записи и калькуляторы нажимаются.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {works.map((w) => (
          <article
            key={w.slug}
            id={w.slug}
            className="grid scroll-mt-20 gap-8 border-b border-line py-14 last:border-b-0 sm:py-20 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-4 lg:pt-4">
              <p className="text-muted">{w.kind}</p>
              <h3 className="mt-1 text-[2rem] leading-tight font-semibold tracking-[-0.02em]">
                {w.name}
              </h3>
              <p className="mt-4 max-w-[40ch] leading-relaxed">{w.summary}</p>
              <ul className="mt-6 space-y-2.5">
                {w.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[0.95rem] leading-snug">
                    <span className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-cobalt" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={w.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex rounded-full border border-ink/15 px-5 py-3 font-medium transition-colors hover:border-cobalt hover:text-cobalt"
              >
                Открыть сайт
              </a>
            </div>

            <a
              href={w.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Открыть сайт «${w.name}»`}
              className="group relative block rounded-2xl p-4 pb-10 sm:p-8 sm:pb-16 lg:col-span-8"
              style={{ background: w.accent }}
            >
              <img
                src={`/works/${w.slug}-desktop.webp`}
                alt={`Сайт «${w.name}» на компьютере`}
                width={1440}
                height={900}
                loading="lazy"
                decoding="async"
                className="w-[88%] rounded-lg border border-black/10 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none"
              />
              <img
                src={`/works/${w.slug}-phone.webp`}
                alt={`Сайт «${w.name}» на телефоне`}
                width={780}
                height={1688}
                loading="lazy"
                decoding="async"
                className="absolute right-4 bottom-4 w-[24%] rounded-[1.1rem] border-4 border-night shadow-[0_18px_40px_-16px_rgba(0,0,0,0.55)] sm:right-8 sm:bottom-8 sm:rounded-[1.6rem] sm:border-[6px]"
              />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
