"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Плавный скролл Lenis на ПК. На телефонах и планшетах (сенсор) и при «меньше анимаций» —
 * обычный скролл системы. В покое Lenis сам останавливает свой цикл кадров.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const off =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse), (max-width: 1023px)").matches;
    if (off) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.12 });
    return () => lenis.destroy();
  }, []);
  return null;
}
