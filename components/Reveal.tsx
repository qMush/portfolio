"use client";

import { useEffect } from "react";

/**
 * Включает «сборку» элементов с атрибутом data-reveal: когда элемент доезжает до экрана,
 * ему ставится класс is-in, и CSS собирает его на место. Каждый элемент — один раз.
 * При «меньше анимации» всё сразу на месте.
 */
export function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    document.documentElement.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

type Part = { text: string; className?: string };

/** Псевдослучайные, но одинаковые при каждой сборке страницы смещения букв */
const jitter = (i: number, salt: number, range: number) => ((((i + 1) * 9301 + salt * 49297) % 233280) / 233280 - 0.5) * 2 * range;

/**
 * Текст, который «собирается» из разлетевшихся букв, когда доезжает до экрана.
 * Слова не разрываются переносом (неразрывный пробел держит слова вместе). Для скринридеров — обычный текст.
 */
export function Assemble({ parts, as: Tag = "span", className = "" }: { parts: Part[]; as?: "span" | "h2" | "p"; className?: string }) {
  let k = 0;
  const plain = parts.map((p) => p.text).join("");
  return (
    <Tag className={`assemble ${className}`} data-reveal="assemble">
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {parts.map((part, pi) => (
          <span key={pi} className={part.className}>
            {part.text.split(/( +)/).map((word, wi) =>
              /^ +$/.test(word) ? (
                " "
              ) : (
                <span key={wi} className="assemble-word">
                  {Array.from(word).map((ch) => {
                    const i = k++;
                    return (
                      <span
                        key={i}
                        className="ch"
                        style={{
                          ["--k" as string]: i,
                          ["--x" as string]: `${jitter(i, 1, 1.4).toFixed(2)}em`,
                          ["--y" as string]: `${jitter(i, 2, 1.1).toFixed(2)}em`,
                          ["--r" as string]: `${jitter(i, 3, 50).toFixed(0)}deg`,
                        }}
                      >
                        {ch}
                      </span>
                    );
                  })}
                </span>
              ),
            )}
          </span>
        ))}
      </span>
    </Tag>
  );
}
