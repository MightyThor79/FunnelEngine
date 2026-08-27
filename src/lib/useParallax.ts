import { useEffect, useRef } from "react";

// Slow parallax for WINDOW stills. Listens in capture phase so scrolls inside
// the mobile frame move the stills too. Static under prefers-reduced-motion.
export function useParallax<T extends HTMLElement>(factor: number) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const apply = () => {
      raf = 0;
      if (mq.matches) {
        el.style.transform = "";
        return;
      }
      const parent = el.parentElement;
      if (!parent) return;
      const r = parent.getBoundingClientRect();
      const off = (r.top + r.height / 2 - window.innerHeight / 2) * factor;
      el.style.transform = `translateY(${off.toFixed(1)}px)`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };

    window.addEventListener("scroll", schedule, { passive: true, capture: true });
    window.addEventListener("resize", schedule, { passive: true });
    mq.addEventListener("change", schedule);
    schedule();

    return () => {
      window.removeEventListener("scroll", schedule, { capture: true });
      window.removeEventListener("resize", schedule);
      mq.removeEventListener("change", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [factor]);

  return ref;
}
