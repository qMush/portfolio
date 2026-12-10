import { works } from "@/lib/site";

export default function Works() {
  return (
    <section id="works" className="scroll-mt-20">
      <div className="mx-auto max-w-[1320px] px-5 pt-24 sm:px-8 sm:pt-36">
        <h2 className="text-[2.75rem] leading-none font-semibold tracking-[-0.04em] sm:text-[5rem]">Работы</h2>
        <p className="mt-5 text-xl text-muted">Пять живых демо-сайтов. Откройте любой с телефона.</p>
      </div>

      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {works.map((w, i) => (
          <article
            key={w.slug}
            id={w.slug}
            className="grid scroll-mt-20 gap-8 border-b border-line py-14 last:border-b-0 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-12"
          >
            <div className="lg:col-span-4">
              <p className="font-mono text-sm text-cobalt tabular-nums">
                {String(i + 1).padStart(2, "0")} — {w.kind}
              </p>
              <h3 className="mt-3 text-[2.4rem] leading-none font-semibold tracking-[-0.03em]">{w.name}</h3>
              <p className="mt-5 max-w-[38ch] text-lg leading-relaxed text-muted">{w.summary}</p>
              <a
                href={w.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex rounded-full border border-white/15 px-6 py-3.5 text-lg font-medium transition-colors hover:border-cobalt hover:text-cobalt"
              >
                Открыть сайт ↗
              </a>
            </div>

            {/* Пастельная подложка цвета самого сайта — вместо белого */}
            <a
              href={w.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Открыть сайт «${w.name}»`}
              className="group relative block rounded-3xl p-4 pb-10 sm:p-8 sm:pb-16 lg:col-span-8"
              style={{ background: w.accent }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/works/${w.slug}-desktop.webp`}
                alt={`Сайт «${w.name}» на компьютере`}
                width={1440}
                height={900}
                loading="lazy"
                decoding="async"
                className="w-[88%] rounded-lg border border-black/10 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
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
