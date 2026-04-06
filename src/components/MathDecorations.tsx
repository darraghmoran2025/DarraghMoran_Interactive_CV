import { motion } from "framer-motion";

const equations = [
  { text: "Fₙ = Fₙ₋₁ + Fₙ₋₂", x: "5%", y: "12%", rotate: -3, opacity: 0.09 },
  { text: "φ = (1+√5)/2 ≈ 1.618", x: "82%", y: "8%", rotate: 2, opacity: 0.08 },
  { text: "lim Fₙ₊₁/Fₙ = φ", x: "88%", y: "42%", rotate: -5, opacity: 0.09 },
  { text: "1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89...", x: "3%", y: "52%", rotate: 1, opacity: 0.06 },
  { text: "φ² = φ + 1", x: "78%", y: "70%", rotate: -2, opacity: 0.08 },
  { text: "Fₙ = (φⁿ - ψⁿ)/√5", x: "12%", y: "82%", rotate: 3, opacity: 0.07 },
  { text: "1/φ = φ - 1", x: "75%", y: "28%", rotate: -4, opacity: 0.07 },
  { text: "∑Fₖ = Fₙ₊₂ - 1", x: "8%", y: "33%", rotate: 2, opacity: 0.06 },
  { text: "gcd(Fₘ,Fₙ) = F_gcd(m,n)", x: "70%", y: "55%", rotate: -1, opacity: 0.05 },
];

// Fibonacci spiral points (approximate golden spiral)
const spiralPoints = Array.from({ length: 40 }, (_, i) => {
  const angle = i * 0.3;
  const r = 2 * Math.pow(1.1, i);
  return { x: 50 + r * Math.cos(angle), y: 50 + r * Math.sin(angle) };
}).filter(p => p.x > 0 && p.x < 100 && p.y > 0 && p.y < 100);

const MathDecorations = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
    {/* Faint golden spiral */}
    <svg className="absolute inset-0 w-full h-full opacity-[0.04]" viewBox="0 0 100 100" preserveAspectRatio="none">
      <motion.path
        d={`M ${spiralPoints.map(p => `${p.x},${p.y}`).join(" L ")}`}
        fill="none"
        stroke="hsl(42, 80%, 65%)"
        strokeWidth="0.3"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 1.5, duration: 4, ease: "easeOut" }}
      />
    </svg>

    {equations.map((eq, i) => (
      <motion.span
        key={i}
        className="absolute font-mono text-foreground select-none whitespace-nowrap"
        style={{ left: eq.x, top: eq.y, opacity: eq.opacity, rotate: `${eq.rotate}deg` }}
        initial={{ opacity: 0 }}
        animate={{ opacity: eq.opacity }}
        transition={{ delay: 1 + i * 0.2, duration: 1.5 }}
      >
        {eq.text}
      </motion.span>
    ))}
  </div>
);

export default MathDecorations;
