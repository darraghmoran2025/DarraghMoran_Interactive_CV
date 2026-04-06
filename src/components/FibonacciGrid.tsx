import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { prepare, layout } from "@chenglou/pretext";
import { useEffect, useRef, useState, CSSProperties } from "react";
import ProofVisuals from "./ProofVisuals";

/**
 * True Fibonacci spiral tiling — 13-column × 8-row CSS grid.
 * Layout matches the classic reference image: largest square on the LEFT,
 * spiral tightens toward the innermost squares at the bottom-right.
 *
 * Grid coordinate system (0-indexed):
 *   F6 (Hero,       8×8): x  0–8,  y 0–8   ← LEFT, dominant
 *   F5 (Experience, 5×5): x  8–13, y 0–5   ← TOP-RIGHT
 *   F4 (Markets,    3×3): x 10–13, y 5–8   ← BOTTOM-RIGHT
 *   F3 (Leadership, 2×2): x  8–10, y 5–7   ← BOTTOM-MIDDLE
 *   F2 (Projects,   1×1): x  9–10, y 7–8   ← INNER
 *   F1 (Skills,     1×1): x  8–9,  y 7–8   ← INNERMOST
 *
 * Spiral centre: (9.5, 7.0) — the convergence point of the nested rectangles.
 * Traces CW in screen coords from F3 outward through F4 → F6 → F5.
 */

export interface GridCell {
  id: string;
  label: string;
  fibLabel: string;
  fibN: number;
  /** CSS grid-column value (1-indexed) */
  col: string;
  /** CSS grid-row value (1-indexed) */
  row: string;
  colorVar: string;
  description: string;
  mathSymbol: string;
}

export const CELLS: GridCell[] = [
  // Innermost → outermost (Fibonacci sequence order F1…F6)
  {
    id: "skills",
    label: "Skills",
    fibLabel: "F(1)",
    fibN: 1,
    col: "10 / 11",
    row: "8 / 9",
    colorVar: "--chalk-green",
    description: "Technical & Interests",
    mathSymbol: "∈",
  },
  {
    id: "projects",
    label: "Projects",
    fibLabel: "F(3)",
    fibN: 2,
    col: "9 / 11",
    row: "6 / 8",
    colorVar: "--chalk-orange",
    description: "Portfolio",
    mathSymbol: "∑",
  },
  {
    id: "markets",
    label: "Markets",
    fibLabel: "F(4)",
    fibN: 3,
    col: "11 / 14",
    row: "6 / 9",
    colorVar: "--chalk-blue",
    description: "Capital Market Achievements",
    mathSymbol: "∂",
  },
  {
    id: "experience",
    label: "Experience",
    fibLabel: "F(5)",
    fibN: 5,
    col: "9 / 14",
    row: "1 / 6",
    colorVar: "--chalk-yellow",
    description: "Work History",
    mathSymbol: "∫",
  },
  {
    id: "hero",
    label: "Darragh Moran",
    fibLabel: "F(6)",
    fibN: 8,
    col: "1 / 9",
    row: "1 / 9",
    colorVar: "--chalk-white",
    description: "Financial Mathematics & Economics",
    mathSymbol: "φ",
  },
];

// ---------------------------------------------------------------------------
// Golden spiral — CW in screen coords (y-down)
// x(t) = cx + r(t)·sin(t)
// y(t) = cy − r(t)·cos(t)
// r(t) = a · φ^(2t/π)   ← grows by φ each quarter-turn
// ---------------------------------------------------------------------------
function buildSpiralPath(): string {
  // Convergence point: corner where F1/F2/F3 cells meet (SVG coords, 0-indexed)
  const cx = 9.0;
  const cy = 7.0;
  const a = 0.38;
  const phi = 1.618;
  const steps = 700;
  const tMax = 13.5; // ~2.15 full turns — arcs sweep into hero section

  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * tMax;
    const r = a * Math.pow(phi, (2 * t) / Math.PI);
    const x = cx + r * Math.sin(t);
    const y = cy - r * Math.cos(t);
    if (x >= -0.5 && x <= 13.5 && y >= -0.5 && y <= 8.5) {
      pts.push(`${x.toFixed(3)},${y.toFixed(3)}`);
    }
  }
  if (pts.length === 0) return "";
  return `M ${pts[0]} L ${pts.slice(1).join(" L ")}`;
}

// ---------------------------------------------------------------------------
// Precomputed spiral points for cursor-trail nearest-point lookup.
// Mirrors buildSpiralPath parameters exactly.
// ---------------------------------------------------------------------------
function buildSpiralPoints(): Array<{ x: number; y: number }> {
  const cx = 9.0, cy = 7.0, a = 0.38, phi = 1.618, steps = 700, tMax = 13.5;
  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * tMax;
    const r = a * Math.pow(phi, (2 * t) / Math.PI);
    const x = cx + r * Math.sin(t);
    const y = cy - r * Math.cos(t);
    if (x >= -0.5 && x <= 13.5 && y >= -0.5 && y <= 8.5) pts.push({ x, y });
  }
  return pts;
}

const SPIRAL_PTS = buildSpiralPoints();

function nearestSpiralPoint(mx: number, my: number) {
  let best = SPIRAL_PTS[0];
  let bestD = Infinity;
  for (const p of SPIRAL_PTS) {
    const d = (p.x - mx) ** 2 + (p.y - my) ** 2;
    if (d < bestD) { bestD = d; best = p; }
  }
  return best;
}

// ---------------------------------------------------------------------------
// Use pretext to measure label text and flag any that will overflow their cell.
// This lets us downscale font sizes before painting rather than after reflow.
// ---------------------------------------------------------------------------
function useFittedFontSize(
  text: string,
  fontSpec: string,
  maxWidth: number
): number {
  const [size, setSize] = useState<number>(parseInt(fontSpec));

  useEffect(() => {
    if (maxWidth <= 0) return;
    let fs = parseInt(fontSpec);
    let fits = false;
    while (fs >= 8 && !fits) {
      const spec = fontSpec.replace(/^\d+/, String(fs));
      try {
        const p = prepare(text, spec);
        const { lineCount } = layout(p, maxWidth, fs * 1.2);
        if (lineCount <= 1) fits = true;
        else fs -= 2;
      } catch {
        break;
      }
    }
    setSize(fs);
  }, [text, fontSpec, maxWidth]);

  return size;
}

// ---------------------------------------------------------------------------
// Individual grid cell
// ---------------------------------------------------------------------------
interface CellProps {
  cell: GridCell;
  onSelect: (id: string) => void;
  containerWidth: number;
  proofActive: boolean;
}

function Cell({ cell, onSelect, containerWidth, proofActive }: CellProps) {
  const colSpan = parseInt(cell.col.split("/")[1]) - parseInt(cell.col.split("/")[0]);
  const cellWidth = (containerWidth / 13) * colSpan - 16;

  // Start high so the fitting algorithm has room to shrink to the right size
  const startPx = cell.fibN >= 8 ? 80 : cell.fibN >= 5 ? 48 : cell.fibN >= 3 ? 28 : cell.fibN >= 2 ? 18 : 12;
  const labelFont = `${startPx}px "Press Start 2P"`;
  const rawFittedSize = useFittedFontSize(cell.label, labelFont, Math.max(cellWidth, 1));
  // Only cap the tiny 1×1 cells — let large cells fill their space
  const fittedSize = cell.fibN >= 3 ? rawFittedSize : Math.min(rawFittedSize, cell.fibN >= 2 ? 16 : 9);

  const color = `hsl(var(${cell.colorVar}))`;
  const glow = `hsl(var(${cell.colorVar}) / 0.25)`;

  // 3D tilt — springs for smooth return-to-zero
  const maxTilt = Math.min(cell.fibN * 1.8, 9);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springRotX = useSpring(rotX, { stiffness: 350, damping: 30 });
  const springRotY = useSpring(rotY, { stiffness: 350, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    rotX.set(((e.clientY - r.top) / r.height - 0.5) * -maxTilt);
    rotY.set(((e.clientX - r.left) / r.width - 0.5) * maxTilt);
  };
  const handleMouseLeave = () => { rotX.set(0); rotY.set(0); };

  return (
    <motion.button
      onClick={() => onSelect(cell.id)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="fib-cell group relative overflow-hidden cursor-pointer text-left border border-white/[0.06] focus:outline-none"
      style={{
        gridColumn: cell.col,
        gridRow: cell.row,
        viewTransitionName: `section-${cell.id}`,
        "--cell-color": `hsl(var(${cell.colorVar}) / 0.55)`,
        rotateX: springRotX,
        rotateY: springRotY,
        transformPerspective: 800,
      } as React.CSSProperties}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.05 * cell.fibN, duration: 0.5 }}
      whileHover={{ backgroundColor: "hsl(150 22% 20% / 0.85)" }}
    >
      {/* Large ghost number */}
      <span
        className="absolute bottom-0 right-1 font-mono font-bold opacity-[0.04] leading-none select-none pointer-events-none"
        style={{ fontSize: `${cell.fibN * 14 + 8}px`, color }}
      >
        {cell.fibN}
      </span>

      {/* Fibonacci counter badge — reveals on hover */}
      <div className="absolute inset-x-0 bottom-1 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
        <span
          className="font-mono rounded"
          style={{
            fontSize: "8px",
            color,
            padding: "1px 5px",
            background: "hsl(150 18% 8% / 0.8)",
            border: `1px solid hsl(var(${cell.colorVar}) / 0.3)`,
          }}
        >
          {cell.fibLabel} = {cell.fibN}
        </span>
      </div>

      {/* Content — hidden during proof mode */}
      <div
        className="relative z-10 h-full flex flex-col p-2 transition-opacity duration-300"
        style={{ opacity: proofActive ? 0 : 1 }}
      >
        <span
          className="font-mono leading-none"
          style={{ fontSize: "10px", color, opacity: 0.55 }}
        >
          {cell.fibLabel}
        </span>

        {cell.fibN >= 1 && (
          <div className="flex-1 flex flex-col justify-center">
            <span
              className="font-hand block leading-tight"
              style={{ fontSize: `${fittedSize}px`, color, textShadow: `0 0 8px ${glow}` }}
            >
              {cell.label}
            </span>
            {cell.fibN >= 3 && (
              <span
                className="font-chalk mt-1 opacity-60 leading-snug"
                style={{ fontSize: `${Math.min(fittedSize * 0.55, 14)}px`, color: "hsl(var(--foreground))" }}
              >
                {cell.description}
              </span>
            )}
          </div>
        )}

        {cell.fibN >= 5 && (
          <span
            className="font-mono opacity-20 group-hover:opacity-50 transition-opacity"
            style={{ fontSize: "10px", color }}
          >
            {cell.mathSymbol} → explore
          </span>
        )}
      </div>

      {/* One-shot border flash on first render — signals interactivity */}
      <motion.div
        className="absolute inset-0 border-2 pointer-events-none"
        style={{ borderColor: `hsl(var(${cell.colorVar}) / 0.55)` }}
        initial={{ opacity: 0.9 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 0.25 + cell.fibN * 0.09, duration: 1.6, ease: "easeOut" }}
      />

      {/* Hero-cell pulse ring — two pulses on load to prompt first click */}
      {cell.id === "hero" && (
        <motion.div
          className="absolute inset-0 border-2 pointer-events-none z-20"
          style={{ borderColor: color }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.8, 0, 0.55, 0] }}
          transition={{ delay: 1.8, duration: 3.2, times: [0, 0.18, 0.42, 0.65, 1], ease: "easeInOut" }}
        />
      )}

      {/* Persistent hover border glow */}
      <div
        className="absolute inset-0 border-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{ borderColor: `hsl(var(${cell.colorVar}) / 0.35)` }}
      />
    </motion.button>
  );
}

// ---------------------------------------------------------------------------
// Mobile stacked nav — replaces the grid on portrait/small screens
// ---------------------------------------------------------------------------
function MobileFibGrid({
  onSelect,
}: {
  onSelect: (id: string) => void;
}) {

  const ordered = [...CELLS].reverse(); // hero → skills
  return (
    <div className="blackboard-bg min-h-dvh flex flex-col overflow-y-auto">
      {/* Identity header */}
      <div className="px-5 pt-10 pb-4">
        <div>
          <p className="font-mono chalk-yellow opacity-50 mb-2" style={{ fontSize: "9px", letterSpacing: "0.04em" }}>
            {"// F(n) = F(n-1) + F(n-2)"}
          </p>
          <p className="font-hand text-2xl chalk-text leading-loose">Darragh Moran</p>
          <p className="font-mono text-muted-foreground/40 mt-1" style={{ fontSize: "9px" }}>
            φ = 1.618… · tap a section to explore
          </p>
        </div>
      </div>

      {/* Section nav cards */}
      <div className="flex-1 px-4 pb-6 space-y-3">
        {ordered.map((cell, i) => {
          const color = `hsl(var(${cell.colorVar}))`;
          const glow  = `hsl(var(${cell.colorVar}) / 0.2)`;
          return (
            <motion.button
              key={cell.id}
              onClick={() => onSelect(cell.id)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.35 }}
              className="w-full text-left bg-card/40 border border-white/[0.06] rounded-sm p-4 active:scale-[0.98] transition-transform"
              whileHover={{ backgroundColor: "hsl(150 22% 20% / 0.85)" }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-baseline justify-between mb-1">
                <span className="font-mono" style={{ fontSize: "9px", color, opacity: 0.55 }}>
                  {cell.fibLabel} = {cell.fibN}
                </span>
                <span className="font-mono" style={{ fontSize: "10px", color, opacity: 0.35 }}>
                  {cell.mathSymbol}
                </span>
              </div>
              <span
                className="font-hand text-sm block leading-loose mb-0.5"
                style={{ color, textShadow: `0 0 8px ${glow}` }}
              >
                {cell.label}
              </span>
              <span className="font-chalk text-lg text-foreground/55 block">{cell.description}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="px-5 pb-5 flex justify-between">
        <span className="font-mono text-muted-foreground/25" style={{ fontSize: "9px" }}>
          1 · 1 · 2 · 3 · 5 · 8 · 13 · …
        </span>
        <span className="font-mono text-muted-foreground/20" style={{ fontSize: "9px" }}>
          F(1)→Skills · F(6)→Hero
        </span>
      </div>

    </div>
  );
}

// ---------------------------------------------------------------------------
// Main grid
// ---------------------------------------------------------------------------
interface Props {
  onSelect: (id: string) => void;
  proofMode?: boolean;
  onProofToggle?: () => void;
}

const spiralPath = buildSpiralPath();

export default function FibonacciGrid({ onSelect, proofMode = false, onProofToggle }: Props) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Intro overlay — fades after 3.5 s to onboard first-time visitors
  const [showIntro, setShowIntro] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShowIntro(false), 3500);
    return () => clearTimeout(t);
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const [unwinding, setUnwinding] = useState<string | null>(null);
  const [proofReady, setProofReady] = useState(false);
  const [proofWipeDir, setProofWipeDir] = useState<"enter" | "exit" | null>(null);
  const prevProofMode = useRef(false);
  const wipeTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    setWidth(el.getBoundingClientRect().width);
    return () => ro.disconnect();
  }, []);

  // Proof mode: full-board wipe in both directions
  useEffect(() => {
    wipeTimers.current.forEach(clearTimeout);
    wipeTimers.current = [];

    if (proofMode && !prevProofMode.current) {
      // Enter: wipe clears board, then proofs calibrate in
      setProofReady(false);
      setProofWipeDir("enter");
      wipeTimers.current.push(setTimeout(() => setProofReady(true), 580));
      wipeTimers.current.push(setTimeout(() => setProofWipeDir(null), 1180));
    } else if (!proofMode && prevProofMode.current) {
      // Exit: wipe covers proofs, restores grid
      setProofWipeDir("exit");
      wipeTimers.current.push(setTimeout(() => setProofReady(false), 580));
      wipeTimers.current.push(setTimeout(() => setProofWipeDir(null), 1180));
    }
    prevProofMode.current = proofMode;
    return () => wipeTimers.current.forEach(clearTimeout);
  }, [proofMode]);

  // Intercept cell selection: play unwind animation then fire navigation
  const handleCellSelect = (id: string) => {
    if (unwinding) return;
    setUnwinding(id);
    setTimeout(() => onSelect(id), 440);
  };

  const handleGridMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (unwinding) return; // freeze trail during unwind
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const svgX = ((e.clientX - rect.left) / rect.width) * 13;
    const svgY = ((e.clientY - rect.top) / rect.height) * 8;
    setCursor(nearestSpiralPoint(svgX, svgY));
  };

  if (isMobile) return <MobileFibGrid onSelect={onSelect} />;

  return (
    <div
      ref={containerRef}
      className="blackboard-bg"
      onMouseMove={handleGridMouseMove}
      onMouseLeave={() => setCursor(null)}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(13, 1fr)",
        gridTemplateRows: "repeat(8, 1fr)",
        width: "100dvw",
        height: "100dvh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Golden spiral overlay — hidden when proof board is clean */}
      <svg
        aria-label="Toggle proof mode"
        className="absolute inset-0 w-full h-full z-10 transition-opacity duration-300"
        style={{ opacity: proofReady ? 0 : 1, pointerEvents: "none" } as CSSProperties}
        viewBox="0 0 13 8"
        preserveAspectRatio="none"
      >
        <defs>
          <clipPath id="grid-clip">
            <rect x="0" y="0" width="13" height="8" />
          </clipPath>
          {/* Chalk glow — blurred copy merged under the crisp line */}
          <filter id="spiral-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="0.09" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Main spiral — unwinds (pathLength→0) when a cell is selected */}
        <motion.path
          d={spiralPath}
          fill="none"
          stroke="hsl(var(--chalk-yellow))"
          strokeWidth="0.11"
          strokeLinecap="round"
          clipPath="url(#grid-clip)"
          filter="url(#spiral-glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={
            unwinding
              ? { pathLength: 0, opacity: 0 }
              : { pathLength: 1, opacity: 0.42 }
          }
          transition={
            unwinding
              ? { duration: 0.38, ease: "easeIn" }
              : { duration: 3.2, delay: 0.3, ease: "easeOut" }
          }
        />

        {/* Pulsing dot — flares then fades on unwind */}
        {/* Invisible larger hit-area for the dot — pointer-events enabled */}
        <circle
          cx="9.0"
          cy="7.0"
          r="0.45"
          fill="transparent"
          style={{ pointerEvents: "all", cursor: "pointer" }}
          onClick={() => onProofToggle?.()}
        />
        <motion.circle
          cx="9.0"
          cy="7.0"
          fill="hsl(var(--chalk-yellow))"
          filter="url(#spiral-glow)"
          style={{ pointerEvents: "none" }}
          initial={{ opacity: 0, r: 0.04 }}
          animate={
            unwinding
              ? { opacity: 0, r: 0.22 }
              : { opacity: [0, 1, 0.6, 1], r: [0.04, 0.11, 0.08, 0.11] }
          }
          transition={
            unwinding
              ? { duration: 0.38, ease: "easeOut" }
              : { delay: 3.2, duration: 2.4, repeat: Infinity, ease: "easeInOut" }
          }
        />
        {/* Outer ripple ring */}
        <motion.circle
          cx="9.0"
          cy="7.0"
          r="0.05"
          fill="none"
          stroke="hsl(var(--chalk-yellow))"
          strokeWidth="0.03"
          animate={
            unwinding
              ? { opacity: 0, r: 0.6 }
              : { opacity: [0.7, 0], r: [0.12, 0.55] }
          }
          transition={
            unwinding
              ? { duration: 0.38, ease: "easeOut" }
              : { delay: 3.4, duration: 2.2, repeat: Infinity, ease: "easeOut" }
          }
        />

        {/* Unwind cell highlight — glowing rect over the clicked cell */}
        <AnimatePresence>
          {unwinding && (() => {
            const uc = CELLS.find((c) => c.id === unwinding);
            if (!uc) return null;
            const x1 = parseInt(uc.col.split("/")[0]) - 1;
            const x2 = parseInt(uc.col.split("/")[1]) - 1;
            const y1 = parseInt(uc.row.split("/")[0]) - 1;
            const y2 = parseInt(uc.row.split("/")[1]) - 1;
            return (
              <motion.rect
                key="unwind-highlight"
                x={x1} y={y1} width={x2 - x1} height={y2 - y1}
                fill={`hsl(var(${uc.colorVar}) / 0.1)`}
                stroke={`hsl(var(${uc.colorVar}))`}
                strokeWidth="0.06"
                filter="url(#spiral-glow)"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.7, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.44 }}
              />
            );
          })()}
        </AnimatePresence>

        {/* ── Spiral cursor trail ──────────────────────────────────────── */}
        {cursor && (
          <g>
            <circle
              cx={cursor.x}
              cy={cursor.y}
              r="0.07"
              fill="hsl(var(--chalk-yellow))"
              opacity="0.8"
              filter="url(#spiral-glow)"
            />
            <text
              x={cursor.x + 0.13}
              y={cursor.y - 0.07}
              fontSize="0.21"
              fontFamily="Fira Code, monospace"
              fill="hsl(var(--chalk-yellow))"
              opacity="0.65"
            >
              φ
            </text>
          </g>
        )}

      </svg>

      {/* Proof canvas — separate SVG so it's visible when spiral SVG is opacity:0 */}
      <svg
        aria-hidden
        className="absolute inset-0 w-full h-full pointer-events-none z-11 transition-opacity duration-300"
        style={{ opacity: proofReady ? 1 : 0 } as CSSProperties}
        viewBox="0 0 13 8"
        preserveAspectRatio="none"
      >
        <defs>
          <filter id="proof-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="0.09" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Proof visualisations */}
        <AnimatePresence>
          {proofMode && proofReady && (
            <ProofVisuals key="proof-visuals" active={proofReady} />
          )}
        </AnimatePresence>

      </svg>

      {/* Full-board chalk wipe — solid curtain sweeps L→R, covers then reveals */}
      <AnimatePresence>
        {proofWipeDir && (
          <motion.div
            key={proofWipeDir}
            className="absolute inset-0 z-50 pointer-events-none"
            style={{
              background: "hsl(var(--background))",
              // Clip so we see a sweeping bar rather than a plain fade
              clipPath: "inset(0)",
            } as CSSProperties}
            initial={{ x: "-105%" }}
            animate={{ x: ["-105%", "0%", "0%", "105%"] }}
            transition={{ duration: 1.2, times: [0, 0.42, 0.58, 1], ease: "easeInOut" }}
          >
            {/* Chalk-dust edge on the leading edge of the wipe */}
            <div
              className="absolute inset-y-0 right-0 w-8 pointer-events-none"
              style={{
                background: "linear-gradient(90deg, transparent, hsl(var(--chalk-white) / 0.25))",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Proof Mode exit button — fades in with annotations */}
      <AnimatePresence>
        {proofMode && (
          <motion.div
            className="absolute top-4 right-4 z-30"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4 }}
          >
            <motion.button
              onClick={onProofToggle}
              className="font-mono text-foreground/70 hover:text-foreground px-3 py-1.5 rounded transition-colors cursor-pointer"
              style={{
                fontSize: "10px",
                background: "hsl(150 18% 10% / 0.85)",
                backdropFilter: "blur(4px)",
                letterSpacing: "0.04em",
                border: "1px solid hsl(42 80% 55% / 0.2)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              ✕ exit proof mode
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fibonacci sequence label — bottom right */}
      <motion.div
        className="absolute bottom-3 right-4 font-mono text-muted-foreground/25 z-20 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{ fontSize: "9px" }}
      >
        1 · 1 · 2 · 3 · 5 · 8 · 13 · 21 · 34 · 55 · 89 · …
      </motion.div>

      {/* Keyboard shortcuts — TOP LEFT, persistent throughout */}
      <motion.div
        className="absolute top-3 left-4 z-30 pointer-events-none select-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <span
          className="font-mono text-foreground/65 px-2 py-1 rounded"
          style={{
            fontSize: "9px",
            background: "hsl(150 18% 10% / 0.8)",
            backdropFilter: "blur(4px)",
            letterSpacing: "0.03em",
          }}
        >
          click any cell &nbsp;·&nbsp; ← →: browse &nbsp;·&nbsp; 1–5: jump &nbsp;·&nbsp; p: proof
        </span>
      </motion.div>

      {/* First-visit intro overlay — centered, fades after 3.5 s */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-40 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
          >
            <span
              className="font-mono text-foreground/75 px-5 py-2.5 rounded"
              style={{
                fontSize: "10px",
                background: "hsl(150 18% 8% / 0.88)",
                backdropFilter: "blur(6px)",
                letterSpacing: "0.06em",
                border: "1px solid hsl(42 80% 55% / 0.15)",
              }}
            >
              // interactive CV &nbsp;·&nbsp; click any cell to explore
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty decorative cell — innermost position, no navigation */}
      <div
        className="fib-cell border border-white/[0.03]"
        style={{ gridColumn: "9 / 10", gridRow: "8 / 9" }}
        aria-hidden
      />

      {/* Grid cells */}
      {CELLS.map((cell) => (
        <Cell
          key={cell.id}
          cell={cell}
          onSelect={handleCellSelect}
          containerWidth={width}
          proofActive={proofReady}
        />
      ))}
    </div>
  );
}
