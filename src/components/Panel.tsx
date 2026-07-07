import { ReactNode, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function Panel({
  children,
  className = "",
  accent = false,
}: {
  children: ReactNode;
  className?: string;
  accent?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // 0..1 across the panel; used for both the tilt and the spotlight position
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(my, [0, 1], [4, -4]), { stiffness: 80, damping: 26 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-4, 4]), { stiffness: 80, damping: 26 });

  // Spotlight position as a translate, not a background recompute —
  // this is the perf-critical change: transform is GPU-composited,
  // a changing `background` string is not and forces a repaint.
  const spotX = useSpring(mx, { stiffness: 120, damping: 20 });
  const spotY = useSpring(my, { stiffness: 120, damping: 20 });
  const spotTransform = useTransform([spotX, spotY], ([sx, sy]: number[]) => {
    const rect = ref.current?.getBoundingClientRect();
    const w = rect?.width ?? 300;
    const h = rect?.height ?? 200;
    return `translate3d(${sx * w - 120}px, ${sy * h - 120}px, 0)`;
  });

  const handleMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };
  const handleLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className={`group relative overflow-hidden border bg-white/[0.03] backdrop-blur transition-colors duration-300 ${
        accent ? "border-white/25" : "border-white/10"
      } hover:border-white/30 ${className}`}
    >
      {/* cursor spotlight: a small pre-blurred layer that only translates */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute h-[240px] w-[240px] rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100 will-change-transform"
        style={{
          transform: spotTransform,
          background: "radial-gradient(circle, rgba(255,255,255,0.14), transparent 70%)",
        }}
      />

      {/* one-shot diagonal reflection sweep on hover */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -inset-y-10 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />
      </div>

      <div className="relative">{children}</div>
    </motion.div>
  );
}
