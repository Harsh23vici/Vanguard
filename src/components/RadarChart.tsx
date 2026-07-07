import { motion } from "framer-motion";

export default function RadarChart({
  data,
  size = 280,
}: {
  data: { label: string; value: number }[];
  size?: number;
}) {
  const center = size / 2;
  const radius = size / 2 - 44;
  const levels = 4;
  const angleFor = (i: number) => (Math.PI * 2 * i) / data.length - Math.PI / 2;

  const pointFor = (i: number, value: number) => {
    const angle = angleFor(i);
    const r = (value / 100) * radius;
    return [center + r * Math.cos(angle), center + r * Math.sin(angle)] as const;
  };

  const polygonPoints = data.map((d, i) => pointFor(i, d.value).join(",")).join(" ");

  return (
    <svg viewBox={`0 0 ${size} ${size}`} width="100%" height={size} className="overflow-visible">
      {/* grid rings */}
      {Array.from({ length: levels }).map((_, ring) => {
        const ringRadius = (radius * (ring + 1)) / levels;
        const ringPoints = data
          .map((_, i) => {
            const angle = angleFor(i);
            return [center + ringRadius * Math.cos(angle), center + ringRadius * Math.sin(angle)].join(",");
          })
          .join(" ");
        return (
          <polygon
            key={ring}
            points={ringPoints}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth={1}
          />
        );
      })}

      {/* spokes */}
      {data.map((_, i) => {
        const angle = angleFor(i);
        return (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={center + radius * Math.cos(angle)}
            y2={center + radius * Math.sin(angle)}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={1}
          />
        );
      })}

      {/* animated data polygon */}
      <motion.polygon
        points={polygonPoints}
        fill="rgba(255,255,255,0.14)"
        stroke="white"
        strokeWidth={1.5}
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: `${center}px ${center}px` }}
      />

      {/* vertices */}
      {data.map((d, i) => {
        const [x, y] = pointFor(i, d.value);
        return (
          <motion.circle
            key={d.label}
            cx={x}
            cy={y}
            r={3}
            fill="white"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 + i * 0.05, duration: 0.3 }}
          />
        );
      })}

      {/* labels */}
      {data.map((d, i) => {
        const angle = angleFor(i);
        const labelR = radius + 26;
        const x = center + labelR * Math.cos(angle);
        const y = center + labelR * Math.sin(angle);
        return (
          <text
            key={d.label}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="10"
            fontFamily="Inter, sans-serif"
            letterSpacing="0.05em"
            fill="rgba(255,255,255,0.55)"
          >
            {d.label.toUpperCase()}
          </text>
        );
      })}
    </svg>
  );
}
