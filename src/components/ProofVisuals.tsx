import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { active: boolean; }

// Inline style overrides CSS inheritance (SVG presentation attrs lose to CSS).
const MONO: React.CSSProperties = { fontFamily: "'Fira Code', monospace" };

// ─── Euler's Identity ────────────────────────────────────────────────────────
// Hero area: x:0–8, y:0–8
function EulersIdentity({ active }: { active: boolean }) {
  const cx = 3.8, cy = 4.0, r = 1.6;
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    if (!active) return;
    let rafId: number;
    const start = performance.now();
    const tick = (now: number) => {
      setAngle(((now - start) / 5000) * Math.PI * 2);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active]);

  const px = cx + r * Math.cos(angle);
  const py = cy - r * Math.sin(angle);
  const traceAngle = angle % (Math.PI * 2);
  const traceX = cx + r * Math.cos(-Math.PI / 2 + traceAngle);
  const traceY = cy + r * Math.sin(-Math.PI / 2 + traceAngle);
  const largeArc = traceAngle > Math.PI ? 1 : 0;

  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ delay: 0.4, duration: 0.8 }} clipPath="url(#cp-hero)">

      {/* Axes */}
      <line x1={cx - r - 0.35} y1={cy} x2={cx + r + 0.35} y2={cy}
        stroke="hsl(var(--chalk-white))" strokeWidth="0.022" opacity="0.45" />
      <line x1={cx} y1={cy - r - 0.35} x2={cx} y2={cy + r + 0.35}
        stroke="hsl(var(--chalk-white))" strokeWidth="0.022" opacity="0.45" />
      <text x={cx + r + 0.38} y={cy + 0.08} fontSize="0.14"
        fill="hsl(var(--chalk-white))" opacity="0.6" style={MONO}>Re</text>
      <text x={cx + 0.07} y={cy - r - 0.38} fontSize="0.14"
        fill="hsl(var(--chalk-white))" opacity="0.6" style={MONO}>Im</text>

      {/* Ghost circle */}
      <circle cx={cx} cy={cy} r={r}
        fill="none" stroke="hsl(var(--chalk-blue))" strokeWidth="0.018" opacity="0.35" />

      {/* Animated circle draw-in */}
      <motion.path
        d={`M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${(cx - 0.001).toFixed(4)} ${cy - r}`}
        fill="none" stroke="hsl(var(--chalk-blue))" strokeWidth="0.05" opacity="0.88"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ delay: 0.2, duration: 1.6, ease: "easeOut" }} />

      {/* Trailing arc */}
      {traceAngle > 0.01 && (
        <path
          d={`M ${cx} ${cy - r} A ${r} ${r} 0 ${largeArc} 1 ${traceX.toFixed(4)} ${traceY.toFixed(4)}`}
          fill="none" stroke="hsl(var(--chalk-yellow))"
          strokeWidth="0.022" opacity="0.45" strokeLinecap="round" />
      )}

      {/* cos / sin components */}
      <line x1={cx} y1={cy} x2={px} y2={cy}
        stroke="hsl(var(--chalk-pink))" strokeWidth="0.025" opacity="0.78"
        strokeDasharray="0.06 0.04" />
      <line x1={px} y1={py} x2={px} y2={cy}
        stroke="hsl(var(--chalk-green))" strokeWidth="0.025" opacity="0.78"
        strokeDasharray="0.06 0.04" />

      {/* Radius */}
      <line x1={cx} y1={cy} x2={px} y2={py}
        stroke="hsl(var(--chalk-yellow))" strokeWidth="0.038" opacity="0.92" />

      {/* Center dot */}
      <circle cx={cx} cy={cy} r="0.04" fill="hsl(var(--chalk-white))" opacity="0.7" />

      {/* Moving point */}
      <circle cx={px} cy={py} r="0.085"
        fill="hsl(var(--chalk-yellow))" style={{ filter: "url(#proof-glow)" }} />

      {/* -1 landmark */}
      <circle cx={cx - r} cy={cy} r="0.055" fill="hsl(var(--chalk-pink))" opacity="0.88" />
      <text x={cx - r} y={cy + 0.22} textAnchor="middle" fontSize="0.12"
        fill="hsl(var(--chalk-pink))" opacity="0.85" style={MONO}>-1</text>

      {/* Main equation */}
      <motion.text x={cx} y={cy + r + 0.52}
        textAnchor="middle" fontSize="0.28"
        fill="hsl(var(--chalk-yellow))"
        style={{ ...MONO, filter: "url(#proof-glow)" }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.5 }}>
        e^(iπ) + 1 = 0
      </motion.text>
    </motion.g>
  );
}

// ─── Linear Regression ───────────────────────────────────────────────────────
// Experience area: x:8–13, y:0–5  (5×5 SVG units)
const REG_POINTS: [number, number][] = [
  [8.6, 4.2], [8.9, 3.8], [9.15, 3.55], [9.4, 3.0],
  [9.7, 2.85], [9.95, 2.3], [10.25, 2.1], [10.55, 1.65],
  [10.85, 1.5], [11.15, 1.0], [11.5, 0.75], [11.8, 0.5],
  [12.1, 0.32],
];

function LinearRegression({ active: _active }: { active: boolean }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ delay: 0.3, duration: 0.8 }} clipPath="url(#cp-experience)">

      {/* Axes */}
      <line x1="8.5" y1="4.65" x2="12.85" y2="4.65"
        stroke="hsl(var(--chalk-white))" strokeWidth="0.022" opacity="0.5" />
      <line x1="8.5" y1="0.35" x2="8.5" y2="4.65"
        stroke="hsl(var(--chalk-white))" strokeWidth="0.022" opacity="0.5" />
      <text x="12.9" y="4.78" fontSize="0.14"
        fill="hsl(var(--chalk-white))" opacity="0.6" style={MONO}>x</text>
      <text x="8.38" y="0.42" fontSize="0.14" textAnchor="end"
        fill="hsl(var(--chalk-white))" opacity="0.6" style={MONO}>y</text>

      {/* Scatter points */}
      {REG_POINTS.map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y}
          fill="hsl(var(--chalk-blue))"
          initial={{ opacity: 0, r: 0 }}
          animate={{ opacity: 0.88, r: 0.07 }}
          transition={{ delay: 0.15 + i * 0.055, duration: 0.25 }} />
      ))}

      {/* Best-fit line */}
      <motion.path d="M 8.58 4.52 L 12.22 0.28"
        fill="none" stroke="hsl(var(--chalk-yellow))"
        strokeWidth="0.052" strokeLinecap="round" opacity="0.95"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ delay: 0.95, duration: 1.1, ease: "easeInOut" }} />

      {/* Residuals */}
      {REG_POINTS.filter((_, i) => i % 3 === 0).map(([x, y], i) => {
        const slope = (0.28 - 4.52) / (12.22 - 8.58);
        const yHat = 4.52 + slope * (x - 8.58);
        return (
          <motion.line key={i} x1={x} y1={y} x2={x} y2={yHat}
            stroke="hsl(var(--chalk-white))" strokeWidth="0.016"
            initial={{ opacity: 0 }} animate={{ opacity: 0.5 }}
            transition={{ delay: 1.5 + i * 0.1, duration: 0.3 }} />
        );
      })}

      {/* Equation */}
      <motion.text x="10.4" y="4.45" textAnchor="middle" fontSize="0.22"
        fill="hsl(var(--chalk-yellow))"
        style={MONO}
        initial={{ opacity: 0 }} animate={{ opacity: 0.95 }}
        transition={{ delay: 1.6, duration: 0.4 }}>
        ŷ = β₀ + β₁x
      </motion.text>
    </motion.g>
  );
}

// ─── Normal Distribution ─────────────────────────────────────────────────────
// Markets area: x:10–13, y:5–8  (3×3 SVG units)
const N_MU = 11.5, N_SIGMA = 0.58;
const N_BASE = 7.72, N_AMP = 2.1;

function bellY(x: number) {
  return N_BASE - N_AMP * Math.exp(-((x - N_MU) ** 2) / (2 * N_SIGMA ** 2));
}
function buildBellPath() {
  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const x = 10.08 + (i / 80) * 2.84;
    pts.push(`${x.toFixed(3)},${bellY(x).toFixed(3)}`);
  }
  return `M ${pts[0]} L ${pts.slice(1).join(" L ")}`;
}
function buildBellFill() {
  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const x = 10.08 + (i / 80) * 2.84;
    pts.push(`${x.toFixed(3)},${bellY(x).toFixed(3)}`);
  }
  return `M 10.08,${N_BASE} L ${pts.join(" L ")} L 12.92,${N_BASE} Z`;
}

function NormalDistribution({ active: _active }: { active: boolean }) {
  const peakY = bellY(N_MU);
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ delay: 0.5, duration: 0.8 }} clipPath="url(#cp-markets)">

      {/* Baseline */}
      <line x1="10.05" y1={N_BASE} x2="12.95" y2={N_BASE}
        stroke="hsl(var(--chalk-white))" strokeWidth="0.02" opacity="0.5" />

      {/* Fill */}
      <motion.path d={buildBellFill()} fill="hsl(var(--chalk-blue))"
        initial={{ opacity: 0 }} animate={{ opacity: 0.25 }}
        transition={{ delay: 1.2, duration: 0.8 }} />

      {/* Curve */}
      <motion.path d={buildBellPath()} fill="none"
        stroke="hsl(var(--chalk-pink))" strokeWidth="0.055" strokeLinecap="round"
        opacity="0.95"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ delay: 0.4, duration: 1.5, ease: "easeInOut" }} />

      {/* μ line */}
      <line x1={N_MU} y1={peakY + 0.04} x2={N_MU} y2={N_BASE}
        stroke="hsl(var(--chalk-yellow))" strokeWidth="0.022" opacity="0.72"
        strokeDasharray="0.08 0.05" />

      {/* ±σ lines */}
      {[N_MU - N_SIGMA, N_MU + N_SIGMA].map((xv, i) => (
        <line key={i} x1={xv} y1={bellY(xv) + 0.04} x2={xv} y2={N_BASE}
          stroke="hsl(var(--chalk-white))" strokeWidth="0.018" opacity="0.55"
          strokeDasharray="0.055 0.04" />
      ))}

      {/* Labels */}
      <text x={N_MU} y={peakY - 0.1} textAnchor="middle" fontSize="0.16"
        fill="hsl(var(--chalk-yellow))" opacity="0.9" style={MONO}>μ</text>
      <text x={N_MU - N_SIGMA} y={N_BASE - 0.08} textAnchor="middle" fontSize="0.13"
        fill="hsl(var(--chalk-white))" opacity="0.65" style={MONO}>-σ</text>
      <text x={N_MU + N_SIGMA} y={N_BASE - 0.08} textAnchor="middle" fontSize="0.13"
        fill="hsl(var(--chalk-white))" opacity="0.65" style={MONO}>+σ</text>
    </motion.g>
  );
}

// ─── Derivative / Tangent ────────────────────────────────────────────────────
// Leadership area: x:8–10, y:5–7  (2×2 SVG units)
// f(x) = 0.8*(x-9)^2 + 5.55, vertex (9.0, 5.55)
const D_A = 0.8, D_XV = 9.0, D_YV = 5.55;

function pY(x: number) { return D_A * (x - D_XV) ** 2 + D_YV; }
function pSlope(x: number) { return 2 * D_A * (x - D_XV); }

function buildParabola() {
  const pts: string[] = [];
  for (let i = 0; i <= 50; i++) {
    const x = 8.35 + (i / 50) * 1.3;
    pts.push(`${x.toFixed(3)},${pY(x).toFixed(3)}`);
  }
  return `M ${pts[0]} L ${pts.slice(1).join(" L ")}`;
}

function DerivativeViz({ active }: { active: boolean }) {
  const [tx, setTx] = useState(8.4);

  useEffect(() => {
    if (!active) return;
    let rafId: number;
    const start = performance.now();
    const period = 3800;
    const tick = (now: number) => {
      const t = ((now - start) % (period * 2)) / period;
      const frac = t <= 1 ? t : 2 - t;
      setTx(8.38 + frac * 1.24);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active]);

  const ty = pY(tx);
  const slope = pSlope(tx);
  const ext = 0.28;
  const lx1 = Math.max(8.33, tx - ext);
  const lx2 = Math.min(9.67, tx + ext);
  const ly1 = ty + slope * (lx1 - tx);
  const ly2 = ty + slope * (lx2 - tx);

  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ delay: 0.45, duration: 0.8 }} clipPath="url(#cp-leadership)">

      {/* Equation */}
      <text x="9.0" y="5.38" textAnchor="middle" fontSize="0.13"
        fill="hsl(var(--chalk-blue))" opacity="0.85" style={MONO}>
        f'(x) = 1.6(x-9)
      </text>

      {/* Parabola */}
      <motion.path d={buildParabola()} fill="none"
        stroke="hsl(var(--chalk-blue))" strokeWidth="0.045" strokeLinecap="round"
        opacity="0.9"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ delay: 0.25, duration: 1.3, ease: "easeOut" }} />

      {/* Tangent */}
      <line x1={lx1} y1={ly1} x2={lx2} y2={ly2}
        stroke="hsl(var(--chalk-orange))"
        strokeWidth="0.04" opacity="0.95" strokeLinecap="round" />

      {/* Touch point */}
      <circle cx={tx} cy={ty} r="0.07" fill="hsl(var(--chalk-orange))"
        style={{ filter: "url(#proof-glow)" }} />

      {/* Live slope */}
      <text x="9.0" y="5.52" textAnchor="middle" fontSize="0.14"
        fill="hsl(var(--chalk-orange))" opacity="0.92" style={MONO}>
        f'={slope.toFixed(2)}
      </text>
    </motion.g>
  );
}

// Cell boundaries in SVG coords (viewBox "0 0 13 8"):
//   Hero       x:0–8,   y:0–8
//   Experience x:8–13,  y:0–5
//   Markets    x:10–13, y:5–8
//   Leadership x:8–10,  y:5–7
const CLIP_DEFS = (
  <defs>
    <clipPath id="cp-hero">
      <rect x="0" y="0" width="8" height="8" />
    </clipPath>
    <clipPath id="cp-experience">
      <rect x="8" y="0" width="5" height="5" />
    </clipPath>
    <clipPath id="cp-markets">
      <rect x="10" y="5" width="3" height="3" />
    </clipPath>
    <clipPath id="cp-leadership">
      <rect x="8" y="5" width="2" height="2" />
    </clipPath>
  </defs>
);

export default function ProofVisuals({ active }: Props) {
  return (
    <>
      {CLIP_DEFS}
      <EulersIdentity active={active} />
      <LinearRegression active={active} />
      <NormalDistribution active={active} />
      <DerivativeViz active={active} />
    </>
  );
}
