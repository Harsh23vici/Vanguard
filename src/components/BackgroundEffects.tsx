import { useEffect, useRef } from "react";
import { useParallax } from "../hooks/useParallax";
import { useMouseParallax } from "../hooks/useMouseParallax";

export default function BackgroundEffects({ imageSrc }: { imageSrc?: string }) {
  const layerRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const mouse = useMouseParallax(10);

  // GSAP ScrollTrigger: slow scale-up + drift as the page scrolls
  useParallax(layerRef as React.RefObject<HTMLElement>, { scaleTo: 1.08, yTo: 6 });

  // Subtle mouse-follow drift on top of the scroll parallax
  useEffect(() => {
    let raf: number;
    const tick = () => {
      if (wrapRef.current) {
        wrapRef.current.style.transform = `translate3d(${mouse.current.x}px, ${mouse.current.y}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mouse]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-black">
      <div ref={wrapRef} className="absolute inset-[-10px] will-change-transform">
        <div
          ref={layerRef}
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{
            backgroundImage: imageSrc
              ? `url(${imageSrc})`
              : "radial-gradient(120% 90% at 50% 20%, #14141c 0%, #08080c 55%, #000 100%)",
            filter: "brightness(0.7) saturate(1.05) blur(1.5px)",
          }}
        />
      </div>

      
     
      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_50%,transparent_35%,rgba(0,0,0,0.75)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black to-transparent" />

      {/* film-grain noise */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
