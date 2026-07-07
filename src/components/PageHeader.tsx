import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function PageHeader({
  eyebrow,
  title,
  accent,
  sub,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  sub?: string;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <div ref={ref} style={{ perspective: 1000 }} className="mx-auto max-w-7xl px-6">
      <motion.div
        style={{ rotateX, y, opacity, transformOrigin: "top center" }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-4 flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-white" />
          <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/50">{eyebrow}</span>
        </div>
        <h1 className="font-podium text-4xl uppercase leading-[0.95] tracking-tight text-white md:text-5xl lg:text-6xl">
          {title} <span className="text-white/35">{accent}</span>
        </h1>
        {sub && <p className="mt-4 max-w-xl font-inter text-sm text-white/50 sm:text-base">{sub}</p>}
      </motion.div>
    </div>
  );
}
