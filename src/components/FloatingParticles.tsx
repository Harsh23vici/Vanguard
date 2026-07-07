import { useCallback, useMemo } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export default function FloatingParticles() {
  const reducedMotion = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  const init = useCallback(async (engine: any) => {
    await loadFull(engine);
  }, []);

  if (reducedMotion) return null;

  return (
    <Particles
      id="ambient-particles"
      init={init}
      className="pointer-events-none fixed inset-0 z-[1]"
      options={{
        fullScreen: { enable: false },
        fpsLimit: 60,
        detectRetina: true,
        background: { color: "transparent" },
        particles: {
          number: { value: 22, density: { enable: true, area: 1100 } },
          color: { value: ["#ffffff", "#cfd3ff"] },
          opacity: {
            value: { min: 0.05, max: 0.3 },
            animation: { enable: true, speed: 0.3, sync: false },
          },
          size: { value: { min: 0.6, max: 2 } },
          move: {
            enable: true,
            speed: 0.2,
            direction: "none",
            random: true,
            straight: false,
            outModes: { default: "out" },
          },
          links: { enable: false },
        },
        interactivity: {
          events: { resize: true },
        },
      }}
    />
  );
}
