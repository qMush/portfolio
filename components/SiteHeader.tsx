"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { subscribeScroll } from "@/lib/scroll";

const NAV = [
  ["Работы", "#works"],
  ["Обо мне", "#about"],
  ["Цены", "#prices"],
  ["Как работаю", "#process"],
] as const;

/** Шапка: прячется, когда листаешь вниз, и возвращается, когда листаешь вверх */
export default function SiteHeader() {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    return subscribeScroll(() => {
      const y = window.scrollY;
      setSolid(y > 40);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 200);
        lastY = y;
      }
    });
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${
        hidden ? "-translate-y-[calc(100%+3rem)]" : "translate-y-0"
      } ${solid ? "border-b border-white/[0.06] bg-paper/95" : "border-b border-transparent"}`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 sm:h-20 sm:px-8 lg:px-12">
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-bold tracking-[-0.03em]">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-cobalt shadow-[0_0_14px_2px_rgb(91_140_255/0.7)]" />
          {site.name}
        </a>
        <nav aria-label="Разделы" className="hidden items-center gap-8 lg:flex">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="nav-link text-[0.95rem]">
              {label}
            </a>
          ))}
        </nav>
        <a href="#anketa" className="btn-anketa">
          <span>Анкета на сайт</span>
          <span aria-hidden="true" className="btn-anketa__arrow">
            →
          </span>
        </a>
      </div>
    </header>
  );
}
