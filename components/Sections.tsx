"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { services, site, telegramLink, whatsappLink } from "@/lib/site";
import { pinProgress, prefersReducedMotion, useScrollVar, viewProgress } from "@/lib/scroll";
import { Assemble } from "@/components/Reveal";

/* ───────────── Цены ───────────── */

/** «от 60 000 ₸» → отсчёт от 0 до 60 000, когда эта цена появилась на экране */
function CountPrice({ value }: { value: string }) {
  const target = Number(value.replace(/\D/g, ""));
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setN(target);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - t0) / 1400);
          setN(Math.round((target * (1 - Math.pow(1 - k, 4))) / 1000) * 1000);
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      // цена считается, когда сама строка с ценой поднялась над нижней пятой частью экрана
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        от {n.toLocaleString("ru-RU")}&nbsp;₸
      </span>
    </span>
  );
}

export function Prices() {
  return (
    <section id="prices" className="relative scroll-mt-20">
      <div className="mx-auto max-w-[1440px] px-5 py-28 sm:px-8 sm:py-40 lg:px-12">
        <Assemble as="h2" className="section-title" parts={[{ text: "Цены" }]} />
        <div className="prices mt-14 sm:mt-20" data-reveal="cols">
          {services.map((s, i) => (
            <article key={s.name} className="price-col" style={{ ["--i" as string]: i }}>
              <span className="price-num font-display">0{i + 1}</span>
              <div className="mt-auto">
                <h3 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">{s.name}</h3>
                <p className="price-for mt-3 text-lg leading-snug text-ink/60">{s.for}</p>
                <p className="mt-8 font-display text-[2.4rem] leading-none font-extrabold tracking-[-0.04em] sm:text-[3rem]">
                  <CountPrice value={s.price} />
                </p>
                {s.oldPrice && <s className="mt-2 block text-lg text-ink/40">{s.oldPrice}</s>}
                <ul className="price-includes">
                  {s.includes.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-lg text-ink/60">
          <span className="text-cobalt">Первым трём клиентам — цена ниже</span> в обмен на отзыв. Домен оплачивается
          отдельно, поддержка — 10&nbsp;000&nbsp;₸/мес.
        </p>
      </div>
    </section>
  );
}

/* ───────────── Как работаю ───────────── */

const steps = [
  { title: "Анкета", text: "Пара минут на вопросы о вашем бизнесе." },
  { title: "План и цена", text: "Разделы, срок и точная стоимость." },
  { title: "Сайт по ссылке", text: "Смотрите с телефона и вносите правки." },
  { title: "Запуск", text: "Домен, заявки — всё работает." },
];

/**
 * Как работаю: на ПК блок закреплён, слева огромная цифра этапа меняется при скролле,
 * справа этапы проявляются по очереди, синяя линия прорисовывается.
 */
export function Process() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const onChange = useCallback((p: number) => setStep(Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999))), []);
  useScrollVar(
    ref,
    (el) => (window.matchMedia("(min-width: 1024px)").matches ? pinProgress(el) : viewProgress(el, 0.7, -0.6)),
    onChange,
  );

  return (
    <section id="process" ref={ref} className="process relative scroll-mt-20" style={{ ["--n" as string]: steps.length }}>
      <div className="process-stage mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="process-left">
          <Assemble as="h2" className="section-title" parts={[{ text: "Как работаю" }]} />
          <div aria-hidden="true" className="process-digit font-display">
            <span className="process-digits" style={{ transform: `translateY(${(-step * 100) / steps.length}%)` }}>
              {steps.map((_, i) => (
                <span key={i}>{i + 1}</span>
              ))}
            </span>
          </div>
        </div>
        <ol className="process-list">
          <span aria-hidden="true" className="process-line">
            <i />
          </span>
          {steps.map((s, i) => (
            <li key={s.title} className={`process-step ${i <= step ? "is-on" : ""}`}>
              <span className="text-lg font-semibold text-cobalt tabular-nums lg:hidden">0{i + 1}</span>
              <h3 className="font-display text-[clamp(2rem,3.6vw,3.4rem)] leading-none font-extrabold tracking-[-0.04em]">
                {s.title}
              </h3>
              <p className="mt-3 text-lg text-ink/60 sm:text-xl">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────── Финал ───────────── */

/** Кнопка слегка тянется к курсору (только мышь; на телефоне и при «меньше анимации» — обычная) */
function Magnetic({ children, className, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const zone = el.parentElement ?? el;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const near = Math.hypot(dx, dy) < r.width;
      el.style.transform = near ? `translate3d(${dx * 0.25}px, ${dy * 0.35}px, 0)` : "";
    };
    const leave = () => {
      el.style.transform = "";
    };
    zone.addEventListener("pointermove", move);
    zone.addEventListener("pointerleave", leave);
    return () => {
      zone.removeEventListener("pointermove", move);
      zone.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <a ref={ref} className={`magnetic ${className ?? ""}`} {...rest}>
      {children}
    </a>
  );
}

/** Финал: «Ваш сайт следующий» заливается синим слева направо по мере скролла */
export function Contact() {
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref, (el) => viewProgress(el, 0.85, 0.05));

  return (
    <section id="contact" ref={ref} className="final relative overflow-hidden">
      <div className="mx-auto flex min-h-[75svh] max-w-[1440px] flex-col justify-center px-5 py-24 sm:px-8 lg:min-h-[100svh] lg:px-12">
        <h2 className="final-title font-display font-extrabold">
          <span>Ваш сайт</span>
          <span>следующий</span>
        </h2>
        <div className="final-actions mt-12 flex flex-wrap gap-4 p-4 -m-4 sm:mt-16">
          <Magnetic href="/brief/" className="btn-primary btn-primary--xl">
            Заполнить анкету
          </Magnetic>
          <Magnetic href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-ghost--xl">
            WhatsApp
          </Magnetic>
          {site.telegram && (
            <Magnetic href={telegramLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-ghost--xl">
              Telegram
            </Magnetic>
          )}
        </div>
      </div>
      <footer className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-3 border-t border-white/10 px-5 py-7 text-base text-ink/50 sm:px-8 lg:px-12">
        <span>
          {site.name}, {new Date().getFullYear()}
        </span>
        {site.email && (
          <a href={`mailto:${site.email}`} className="hover:text-ink">
            {site.email}
          </a>
        )}
      </footer>
    </section>
  );
}
