import { motion } from "framer-motion";
import { CELLS } from "./FibonacciGrid";

interface Props {
  activeSectionId: string;
  onNavigate: (id: string) => void;
}

const PX = 5; // pixels per grid unit

export default function SectionMiniMap({ activeSectionId, onNavigate }: Props) {
  return (
    <motion.div
      className="pointer-events-auto flex-shrink-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.35, duration: 0.4 }}
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(13, ${PX}px)`,
        gridTemplateRows: `repeat(8, ${PX}px)`,
        gap: "1px",
        background: "hsl(150 18% 8% / 0.7)",
        padding: "3px",
        borderRadius: "3px",
        backdropFilter: "blur(4px)",
      }}
      title="Mini-map · click any cell to navigate"
    >
      {CELLS.map((cell) => {
        const isActive = cell.id === activeSectionId;
        return (
          <button
            key={cell.id}
            onClick={() => onNavigate(cell.id)}
            title={`${cell.label} — ${cell.fibLabel}`}
            style={{
              gridColumn: cell.col,
              gridRow: cell.row,
              background: isActive
                ? `hsl(var(${cell.colorVar}) / 0.75)`
                : `hsl(var(${cell.colorVar}) / 0.14)`,
              border: isActive
                ? `1px solid hsl(var(${cell.colorVar}) / 0.95)`
                : "none",
              borderRadius: "1px",
              transition: "background 180ms, border-color 180ms",
              cursor: "pointer",
            }}
          />
        );
      })}
    </motion.div>
  );
}
