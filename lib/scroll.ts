"use client";

import { useEffect, type RefObject } from "react";

// Один общий обработчик скролла на весь сайт: секции подписываются,
// и все пересчёты идут в одном requestAnimationFrame.
type Sub = () => void;
const subs = new Set<Sub>();
let raf = 0;
let bound = false;

const run = () => {
  raf = 0;
  subs.forEach((fn) => fn());
};
const schedule = () => {
  if (!raf) raf = requestAnimationFrame(run);
};

export function subscribeScroll(fn: Sub) {
  subs.add(fn);
  if (!bound) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    bound = true;
  }
  fn();
  return () => {
    subs.delete(fn);
  };
}

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Закреплённая секция: 0 — верх секции у верха экрана, 1 — низ секции у низа экрана */
export function pinProgress(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  return clamp01(-r.top / Math.max(1, r.height - window.innerHeight));
}

/**
 * Секция проезжает через экран: 0 — когда её верх на уровне `from` (доля высоты экрана),
 * 1 — когда верх дошёл до `to`.
 */
export function viewProgress(el: HTMLElement, from = 1, to = 0) {
  const t = el.getBoundingClientRect().top / window.innerHeight;
  return clamp01((from - t) / (from - to));
}

/** Прогресс первого экрана 0…1: на ПК он закреплён (сцена с объектом), на телефоне — за один экран скролла */
export function heroProgress(el: HTMLElement) {
  const pinned = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches;
  return pinned ? pinProgress(el) : viewProgress(el, 0, -1);
}

/**
 * Пишет прогресс скролла в CSS-переменную --p у элемента.
 * onChange вызывается с тем же числом — например, чтобы переключить номер слайда.
 * При «уменьшить анимацию» прогресс сразу 1 (всё в конечном состоянии).
 */
export function useScrollVar(
  ref: RefObject<HTMLElement | null>,
  compute: (el: HTMLElement) => number,
  onChange?: (p: number) => void,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.setProperty("--p", "1");
      onChange?.(1);
      return;
    }
    let last = -1;
    return subscribeScroll(() => {
      const p = compute(el);
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      el.style.setProperty("--p", p.toFixed(4));
      onChange?.(p);
    });
    // compute/onChange — стабильные функции из компонента, пересоздавать подписку не нужно
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}
