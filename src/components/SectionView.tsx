import { motion, AnimatePresence } from "framer-motion";
import { ReactNode, useEffect, useState } from "react";

import { CELLS } from "@/components/FibonacciGrid";
import SectionMiniMap from "@/components/SectionMiniMap";

interface Props {
  sectionId: string;
  onClose: () => void;
  onNavigate: (id: string) => void;
  children: ReactNode;
}


export default function SectionView({ sectionId, onClose, onNavigate, children }: Props) {
  const cell = CELLS.find((c) => c.id === sectionId);
  const fibLabel = cell?.fibLabel ?? "";

  // Mobile swipe hint — shows briefly when a new section opens
  const [showSwipeHint, setShowSwipeHint] = useState(true);
  useEffect(() => {
    setShowSwipeHint(true);
    const t = setTimeout(() => setShowSwipeHint(false), 2800);
    return () => clearTimeout(t);
  }, [sectionId]);

  return (
    <div
      className="blackboard-bg"
      style={
        {
          position: "fixed",
          inset: 0,
          zIndex: 50,
          overflowY: "auto",
          viewTransitionName: `section-${sectionId}`,
        } as React.CSSProperties
      }
    >
      {/* CSS scroll-driven progress bar */}
      <div className="section-scroll-progress" aria-hidden />

      {/* Top bar */}
      <div
        className="sticky top-0 left-0 right-0 z-10 flex items-center justify-between px-4 pt-3 pb-2 pointer-events-none relative"
        style={{ background: "hsl(150 18% 12% / 0.82)", backdropFilter: "blur(8px)" }}
      >
        {/* Left: back + section name */}
        <div className="flex items-center gap-3">
          <motion.button
            onClick={onClose}
            className="pointer-events-auto flex items-center gap-1.5 font-mono text-xs chalk-yellow opacity-75 hover:opacity-100 transition-opacity"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 0.75, x: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            aria-label="Back to overview"
          >
            ← Back
          </motion.button>
          <span className="text-muted-foreground/30 font-mono text-xs">/</span>
          <motion.span
            className="font-mono text-xs text-foreground/60 select-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.4 }}
          >
            {cell?.label ?? sectionId}
          </motion.span>
        </div>

        {/* Right: nav hints + minimap + PDF */}
        <div className="flex items-center gap-3">
          <motion.div
            className="hidden sm:flex items-center gap-2 font-mono text-muted-foreground/45 select-none absolute left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.4 }}
            style={{ fontSize: "10px" }}
          >
            <span>← → browse</span>
            <span className="opacity-40">·</span>
            <span>N: overview</span>
            <span className="opacity-40">·</span>
            <span>1–5: jump</span>
          </motion.div>

          <SectionMiniMap activeSectionId={sectionId} onNavigate={onNavigate} />

          <motion.a
            href="/darragh-moran-cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto font-mono text-xs text-muted-foreground/40 hover:text-muted-foreground/80 transition-colors"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            aria-label="Download CV as PDF"
          >
            ⎙ CV PDF
          </motion.a>
        </div>
      </div>

      {/* Mobile swipe hint — standard cursor sweeping left/right, fades after ~3 s */}
      <AnimatePresence>
        {showSwipeHint && (
          <motion.div
            className="sm:hidden fixed bottom-6 inset-x-0 flex flex-col items-center gap-2 z-40 pointer-events-none"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.5 }}
          >
            {/* Standard arrow cursor sweeping left/right */}
            <motion.div
              animate={{ x: [24, -24, 24] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              <svg width="22" height="30" viewBox="0 0 22 30" aria-hidden>
                {/* Standard OS arrow cursor — stroke outline then fill */}
                <path
                  d="M3 2 L3 24 L8 19 L12 28 L15.5 26.5 L11.5 17.5 L19 17.5 Z"
                  fill="hsl(42 25% 92%)"
                  stroke="hsl(150 18% 8%)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>
            <span
              className="font-mono text-foreground/55 px-4 py-1.5 rounded"
              style={{
                fontSize: "10px",
                background: "hsl(150 18% 8% / 0.88)",
                backdropFilter: "blur(6px)",
                border: "1px solid hsl(42 80% 55% / 0.12)",
                letterSpacing: "0.04em",
              }}
            >
              swipe to browse sections
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 pb-24">
        {children}
      </div>
    </div>
  );
}
