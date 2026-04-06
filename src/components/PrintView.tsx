/**
 * PrintView — static, animation-free CV rendered exclusively in @media print.
 * Hidden on screen (display:none), shown by print CSS (.print-only).
 * Reuses the existing section components; print CSS suppresses Framer Motion
 * initial opacity/transform states so all content renders visible.
 */

import ChalkSection from "./ChalkSection";
import ExperienceSection from "./ExperienceSection";
import LeadershipSection from "./LeadershipSection";
import MarketsSection from "./MarketsSection";
import ProjectsSection from "./ProjectsSection";
import SkillsSection from "./SkillsSection";

export default function PrintView() {
  return (
    <div className="print-only blackboard-bg" style={{ display: "none" }}>
      <div className="max-w-4xl mx-auto px-8 py-10">

        {/* ── CV header ─────────────────────────────────────────────────────── */}
        <div className="pb-6 mb-2 border-b border-border">
          <h1 className="font-hand text-6xl chalk-text leading-tight">Darragh Moran</h1>
          <p className="font-chalk text-xl text-muted-foreground mt-1">
            BSc Financial Mathematics &amp; Economics — University of Galway
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 font-mono text-xs text-muted-foreground">
            <span>d.moran46@universityofgalway.ie</span>
            <span className="opacity-40">·</span>
            <span>linkedin.com/in/darragh-moran-40b24b337</span>
            <span className="opacity-40">·</span>
            <span>github.com/darraghmoran2025</span>
          </div>
        </div>

        {/* ── Education ─────────────────────────────────────────────────────── */}
        <ChalkSection id="print-education" title="Education" mathSymbol="∂">
          <div className="border-l-2 border-border pl-6 relative">
            <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-accent" />
            <h3 className="font-hand text-2xl chalk-yellow">
              BSc Financial Mathematics &amp; Economics
            </h3>
            <p className="font-chalk text-lg text-muted-foreground">University of Galway</p>
          </div>
        </ChalkSection>

        <ExperienceSection />
        <LeadershipSection />
        <MarketsSection />
        <ProjectsSection />
        <SkillsSection />

      </div>
    </div>
  );
}
