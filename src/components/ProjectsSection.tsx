import { motion } from "framer-motion";
import ChalkSection from "./ChalkSection";
import TiltCard from "./TiltCard";

interface Project {
  name: string;
  lang: string;
  desc: string;
  symbol: string;
  symbolFont?: string;
  symbolSvg?: React.ReactNode;
  github: string;
}

const projects: Project[] = [
  {
    name: "Cryptographic Modelling",
    lang: "R",
    desc: "Created a cryptographic cipher designed for a piece of literature; proven applicable across multiple source materials.",
    symbol: "🔐",
    github: "https://github.com/darraghmoran2025/cryptographic-modelling-in-R",
  },
  {
    name: "Options Pricing Engine",
    lang: "Python",
    desc: "Built an options pricing and strategy-analysis engine; computed payoffs for multi-leg strategies and visualised risk profiles under varying market scenarios.",
    symbol: "📈",
    github: "https://github.com/darraghmoran2025/Option-Price-Profit-Calculator",
  },
  {
    name: "Weather Pattern Predictor",
    lang: "Python",
    desc: "ML forecasting pipeline scraping BBC Weather, trained on ERA5 historical data. Produces bias-corrected 7-day predictions with confidence intervals — the model improves with every forecast run.",
    symbol: "🌦",
    github: "https://github.com/darraghmoran2025/weather_prediction_pattern_ML",
  },
  {
    name: "LC Medicine Points Predictor",
    lang: "Python",
    desc: "Designed and launched a Leaving Certificate Points Predictor for Medicine that models future events, places available and measured the probability of outcomes.",
    symbol: "🎯",
    github: "https://darraghmoran2025.github.io/medicine-points-predictor.html/",
  },
  {
    name: "UG SMF Website",
    lang: "TypeScript",
    desc: "Built and designed the official University of Galway Student Managed Fund website. Live platform serving the fund's 50+ members with portfolio updates and investor resources.",
    symbol: "🏦",
    github: "https://github.com/darraghmoran2025/UGSMF_Website",
  },
  {
    name: "Death Checker Tool",
    lang: "C++",
    desc: "Internal tool built at Willis Towers Watson to cross-reference pension client data against national death records. Proven 90–100% effective at identifying excess mortality — adopted into production.",
    symbol: "⚙️",
    github: "https://github.com/darraghmoran2025/death_checker_cpp",
  },
  {
    name: "Blackboard CV",
    lang: "TypeScript",
    desc: "This interactive CV — a Fibonacci-spiral grid built in React/TypeScript with a golden spiral, real-time market data, proof mode visualising F(n+1)/F(n) → φ, and scroll-driven animations.",
    symbol: "φ",
    github: "https://github.com/darraghmoran2025/Darragh_Moran_Interactive_CV",
  },
  {
    name: "Ozymandias",
    lang: "JavaScript",
    desc: "Interactive poetry experience for Shelley's Ozymandias (1818). Words scatter on hover with letter explosions, mouse repels text, and a day/night toggle summons a 320-star sky with a blinking pharaoh face or an Egyptian desert with tumbleweed and sand particles. A separate pillar page animates a stone column cracking, crumbling, and collapsing into dust.",
    symbol: "",
    symbolSvg: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" className="flex-shrink-0 opacity-80">
        <path d="M2 12 C6 5, 18 5, 22 12 C18 19, 6 19, 2 12 Z" />
        <circle cx="12" cy="12" r="3" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
        <path d="M10 17 L8 21" strokeLinecap="round" />
        <path d="M12 17.5 L12 21" strokeLinecap="round" />
        <path d="M14 17 L16 20 L13 19" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    github: "https://darraghmoran2025.github.io/Ozymandias/",
  },
];

const ProjectsSection = () => (
  <ChalkSection id="projects" title="Projects">
    <div className="space-y-5">
      {projects.map((p, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08, duration: 0.45 }}
        >
          <TiltCard className="border-l-2 border-border pl-5 relative">
            <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-accent" />

            {/* Header row */}
            <div className="flex items-start justify-between gap-3 mb-1">
              <h3 className="font-hand text-xs chalk-text leading-loose">{p.name}</h3>
              {p.symbolSvg ?? (
                <span
                  className="text-xl flex-shrink-0"
                  style={p.symbolFont ? { fontFamily: p.symbolFont } : undefined}
                >
                  {p.symbol}
                </span>
              )}
            </div>

            {/* Language badge */}
            <span className="inline-block font-mono text-xs px-2 py-0.5 rounded bg-secondary text-accent mb-2 w-fit">
              {p.lang}
            </span>

            {/* Description */}
            <p className="font-chalk text-xl md:text-2xl text-foreground/80 mb-3">
              {p.desc}
            </p>

            {/* GitHub link */}
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground/50 hover:text-accent transition-colors"
            >
              <span className="opacity-70">→</span>
              <span className="truncate">
                {p.github
                  .replace("https://github.com/darraghmoran2025/", "")
                  .replace("https://", "")}
              </span>
            </a>
          </TiltCard>
        </motion.div>
      ))}
    </div>
  </ChalkSection>
);

export default ProjectsSection;
