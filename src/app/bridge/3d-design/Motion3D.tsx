"use client";

import { useEffect } from "react";

/**
 * Micro-interactions for the 3D Product Design page (styles in 3d-design.css):
 * - scroll reveals for [data-reveal] / [data-draw] (adds .in once on screen)
 * - count-up for [data-count] numbers like "25+" or "10M+"
 * - pointer spotlight on [data-card] (sets --mx / --my)
 * - gentle 3D tilt of the hero visual [data-tilt]
 * Without JS, or with reduced motion, everything is shown as-is.
 */
export default function Motion3D() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".p3d");
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const frames = new Set<number>();
    root.classList.add("motion-on");

    // Count-up: start from 0, run when the stat scrolls into view
    const counters = new Map<HTMLElement, { value: number; suffix: string }>();
    if (!reduce) {
      root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const m = el.textContent?.trim().match(/^(\d+)(.*)$/);
        if (!m) return;
        counters.set(el, { value: Number(m[1]), suffix: m[2] });
        el.textContent = `0${m[2]}`;
      });
    }
    const countUp = (el: HTMLElement, delay: number) => {
      const c = counters.get(el);
      if (!c) return;
      counters.delete(el);
      const duration = 1400;
      let start = 0;
      const tick = (t: number) => {
        if (!start) start = t + delay;
        const p = Math.min(1, Math.max(0, (t - start) / duration));
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(c.value * eased)}${c.suffix}`;
        if (p < 1) frames.add(requestAnimationFrame(tick));
      };
      frames.add(requestAnimationFrame(tick));
    };

    // Scroll reveals
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.add("in");
          io.unobserve(el);
          const delay = Number(el.dataset.i ?? 0) * 90 + 200;
          el.querySelectorAll<HTMLElement>("[data-count]").forEach((c) => countUp(c, delay));
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    root.querySelectorAll("[data-reveal], [data-draw]").forEach((el) => io.observe(el));

    // Pointer spotlight on cards
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>("[data-card]");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    if (finePointer) root.addEventListener("pointermove", onMove);

    // Hero tilt
    const tilt = root.querySelector<HTMLElement>("[data-tilt]");
    const onTilt = (e: PointerEvent) => {
      if (!tilt) return;
      const r = tilt.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
      tilt.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
    };
    const resetTilt = () => {
      tilt?.style.setProperty("--ry", "0deg");
      tilt?.style.setProperty("--rx", "0deg");
    };
    if (tilt && finePointer && !reduce) {
      tilt.addEventListener("pointermove", onTilt);
      tilt.addEventListener("pointerleave", resetTilt);
    }

    return () => {
      io.disconnect();
      frames.forEach(cancelAnimationFrame);
      root.removeEventListener("pointermove", onMove);
      tilt?.removeEventListener("pointermove", onTilt);
      tilt?.removeEventListener("pointerleave", resetTilt);
      // Put back final numbers if we leave mid-count
      counters.forEach((c, el) => (el.textContent = `${c.value}${c.suffix}`));
      root.classList.remove("motion-on");
    };
  }, []);

  return null;
}
