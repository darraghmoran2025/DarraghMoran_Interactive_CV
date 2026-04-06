import { flushSync } from "react-dom";
import { useEffect, useState } from "react";
import FibonacciGrid, { CELLS } from "@/components/FibonacciGrid";
import SectionView from "@/components/SectionView";
import MathDecorations from "@/components/MathDecorations";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import LeadershipSection from "@/components/LeadershipSection";
import MarketsSection from "@/components/MarketsSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import PrintView from "@/components/PrintView";

const experienceWithLeadership = (
  <div className="lg:grid lg:grid-cols-2 lg:gap-10 lg:items-start">
    <ExperienceSection />
    <LeadershipSection />
  </div>
);

const SECTION_CONTENT: Record<string, React.ReactNode> = {
  hero: <HeroSection />,
  experience: experienceWithLeadership,
  markets: <MarketsSection />,
  projects: <ProjectsSection />,
  skills: <SkillsSection />,
};

/** Fibonacci sequence order — outermost (F6 hero) to innermost (F1 skills) */
const SEQUENCE = [...CELLS].reverse().map((c) => c.id);

function transition(fn: () => void) {
  if ("startViewTransition" in document) {
    (document as Document & { startViewTransition: (cb: () => void) => void })
      .startViewTransition(() => flushSync(fn));
  } else {
    fn();
  }
}

export default function Index() {
  const [active, setActive] = useState<string | null>(null);
  const [proofMode, setProofMode] = useState(false);

  const open = (id: string) => { setProofMode(false); transition(() => setActive(id)); };
  const close = () => transition(() => setActive(null));

  // ─── Keyboard navigation ─────────────────────────────────────────────────
  // Home  → return to the overview grid (always)
  // End   → advance to the next section in Fibonacci sequence order;
  //          wraps from the last section (F6 Hero) back to the grid
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Ctrl+P → open pre-made PDF CV instead of browser print dialog
      if ((e.ctrlKey || e.metaKey) && e.key === "p") {
        e.preventDefault();
        window.open("/darragh-moran-cv.pdf", "_blank", "noopener");
        return;
      }

      // p → toggle Proof Mode (grid view only)
      if (e.key === "p" || e.key === "P") {
        if (active === null) { e.preventDefault(); setProofMode((v) => !v); }
        return;
      }

      // 1–5: jump directly to sections
      if (e.key >= "1" && e.key <= "5") {
        const idx = parseInt(e.key) - 1;
        if (idx < SEQUENCE.length) { e.preventDefault(); open(SEQUENCE[idx]); }
        return;
      }
      // n / N: return to grid overview (n as in F(n))
      if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        close();
        return;
      }

      if (e.key === "Home") {
        e.preventDefault();
        close();
      } else if (e.key === "End") {
        e.preventDefault();
        if (active === null) {
          open(SEQUENCE[0]);
        } else {
          const idx = SEQUENCE.indexOf(active);
          if (idx === -1 || idx === SEQUENCE.length - 1) close();
          else open(SEQUENCE[idx + 1]);
        }
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (active === null) {
          open(SEQUENCE[0]);
        } else {
          const idx = SEQUENCE.indexOf(active);
          if (idx === -1 || idx === SEQUENCE.length - 1) close();
          else open(SEQUENCE[idx + 1]);
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (active === null) {
          // Wrap: grid → last section
          open(SEQUENCE[SEQUENCE.length - 1]);
        } else {
          const idx = SEQUENCE.indexOf(active);
          if (idx <= 0) close();
          else open(SEQUENCE[idx - 1]);
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  // ─── Swipe gestures (mobile) ──────────────────────────────────────────────
  useEffect(() => {
    let startX = 0;
    let startY = 0;
    const onTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };
    const onTouchEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      // Ignore short swipes and vertical-dominant gestures
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      if (dx < 0) {
        // swipe left → advance
        if (active === null) open(SEQUENCE[0]);
        else {
          const idx = SEQUENCE.indexOf(active);
          if (idx === -1 || idx === SEQUENCE.length - 1) close();
          else open(SEQUENCE[idx + 1]);
        }
      } else {
        // swipe right → go back
        if (active === null) open(SEQUENCE[SEQUENCE.length - 1]);
        else {
          const idx = SEQUENCE.indexOf(active);
          if (idx <= 0) close();
          else open(SEQUENCE[idx - 1]);
        }
      }
    };
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return (
    <>
      <div className="no-print">
        {active ? (
          <>
            <MathDecorations />
            <SectionView sectionId={active} onClose={close} onNavigate={open}>
              {SECTION_CONTENT[active]}
            </SectionView>
          </>
        ) : (
          <FibonacciGrid onSelect={open} proofMode={proofMode} onProofToggle={() => setProofMode(v => !v)} />
        )}
      </div>
      <PrintView />
    </>
  );
}
