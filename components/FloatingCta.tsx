"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";

/** Кнопка «Написать» в углу: появляется, когда первый экран и блок контактов не видны */
export default function FloatingCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const contact = document.getElementById("contact");
    if (!hero || !contact) return;
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting));
      setShow(!visible.get(hero) && !visible.get(contact));
    });
    io.observe(hero);
    io.observe(contact);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`fixed right-4 bottom-4 z-40 rounded-full bg-cobalt px-5 py-3.5 font-semibold text-night shadow-[0_16px_40px_-12px_rgba(91,140,255,0.6)] transition-[opacity,transform] duration-300 hover:bg-cobalt-deep motion-reduce:transition-none sm:right-6 sm:bottom-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      Написать в WhatsApp
    </a>
  );
}
