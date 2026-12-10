"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type Biz = {
  slug: string; // совпадает со slug в lib/site.ts → картинки /works/<slug>-*.webp
  label: string; // на кнопке
  forWhom: string; // «Сайт для …»
  pastel: string; // фирменный пастельный цвет демо-сайта
};

export const bizList: Biz[] = [
  { slug: "coffee", label: "Кофейня", forWhom: "кофейни", pastel: "#E9E1D4" },
  { slug: "salon", label: "Салон красоты", forWhom: "салона", pastel: "#ECE6EF" },
  { slug: "denta", label: "Стоматология", forWhom: "клиники", pastel: "#DDF1EE" },
  { slug: "autoservice", label: "Автосервис", forWhom: "автосервиса", pastel: "#E8E4DA" },
  { slug: "stroi", label: "Стройка", forWhom: "стройкомпании", pastel: "#E6EAF0" },
];

const BUILD_MS = 1100;
const AUTO_MS = 4200;

/**
 * Логика «пересборки»: выбрали бизнес → 1,1 с идёт сборка (прогресс 0→100),
 * потом показываем новый сайт. Пока человек ничего не трогал — бизнесы листаются сами.
 */
export function useBuilder() {
  const [shown, setShown] = useState(0); // какой сайт сейчас показан
  const [target, setTarget] = useState(0); // какой собираем
  const [progress, setProgress] = useState(100);
  const [touched, setTouched] = useState(false);
  const raf = useRef<number | null>(null);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const build = useCallback((i: number) => {
    if (raf.current) cancelAnimationFrame(raf.current);
    setTarget(i);
    if (reduced.current) {
      setShown(i);
      setProgress(100);
      return;
    }
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / BUILD_MS);
      setProgress(Math.round(p * 100));
      if (p < 1) raf.current = requestAnimationFrame(tick);
      else setShown(i);
    };
    setProgress(0);
    raf.current = requestAnimationFrame(tick);
  }, []);

  const pick = useCallback(
    (i: number) => {
      setTouched(true);
      if (i !== target) build(i);
    },
    [build, target],
  );

  // Автопрокрутка, пока человек не нажал сам
  useEffect(() => {
    if (touched || reduced.current) return;
    const t = setTimeout(() => build((target + 1) % bizList.length), AUTO_MS);
    return () => clearTimeout(t);
  }, [touched, target, build]);

  useEffect(() => () => {
    if (raf.current) cancelAnimationFrame(raf.current);
  }, []);

  const building = progress < 100;
  return { shown: bizList[shown], target: bizList[target], targetIndex: target, progress, building, pick };
}

const GLYPHS = "АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЮЯ#/_<>01";

/** Текст «перебирает» буквы и собирается в новое слово */
export function useScramble(text: string, ms = 650) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOut(text);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / ms);
      const fixed = Math.floor(p * text.length);
      let s = text.slice(0, fixed);
      for (let i = fixed; i < text.length; i++) {
        s += text[i] === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)].toLowerCase();
      }
      setOut(s);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, ms]);
  return out;
}
