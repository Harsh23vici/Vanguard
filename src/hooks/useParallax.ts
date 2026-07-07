import { useEffect, RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


export function useParallax(ref: RefObject<HTMLElement>, options?: { scaleTo?: number; yTo?: number }) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scale: 1, yPercent: 0 },
        {
          scale: options?.scaleTo ?? 1.08,
          yPercent: options?.yTo ?? 6,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [ref, options?.scaleTo, options?.yTo]);
}
