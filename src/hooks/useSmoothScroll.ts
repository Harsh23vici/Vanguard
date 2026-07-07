import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";


export default function useSmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
  duration: 1.4,
  lerp: 0.1,
  easing: (t) => 1 - Math.pow(1 - t, 4),
  smoothWheel: true,
  syncTouch: true,
});

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}
