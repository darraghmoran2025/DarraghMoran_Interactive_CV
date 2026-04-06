import { motion } from "framer-motion";

const HeroSection = () => (
  <section id="hero" className="py-10 md:py-14 relative">
    {/* Radial glow behind content */}
    <motion.div
      className="absolute inset-0 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2, duration: 1.5 }}
      style={{
        background: "radial-gradient(ellipse 60% 50% at 50% 40%, hsl(42 80% 55% / 0.07) 0%, transparent 70%)",
      }}
    />

    {/* Decorative concentric rectangles */}
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {[55, 34, 21].map((size, i) => (
        <motion.div
          key={size}
          className="absolute rounded-sm"
          style={{
            width: `min(${size * 3}px, 80vw)`,
            height: `min(${size * 3}px, 80vw)`,
            border: `1px solid hsl(42 80% 55% / ${0.12 - i * 0.02})`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 + i * 0.2, duration: 1.2 }}
        />
      ))}
    </div>

    <div className="relative z-10 max-w-2xl mx-auto px-4 w-full">
      {/* Equation header */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.45 }}
        transition={{ delay: 0.1, duration: 1 }}
        className="font-mono text-xs chalk-yellow mb-5"
      >
        {"// F(n) = F(n-1) + F(n-2)"}
      </motion.p>

      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6, type: "spring" }}
        className="font-hand text-2xl sm:text-3xl md:text-4xl chalk-text text-3d mb-4 leading-loose"
      >
        Darragh Moran
      </motion.h1>

      {/* Divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="h-[2px] bg-gradient-to-r from-transparent via-chalk-yellow/40 to-transparent mb-6"
      />

      {/* Education — prominent, no scroll needed */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="bg-card/30 border border-border rounded p-4 mb-6"
      >
        <p className="font-mono text-xs chalk-yellow opacity-60 mb-2">// education</p>
        <p className="font-chalk text-xl md:text-2xl lg:text-3xl chalk-text">
          BSc Financial Mathematics &amp; Economics
        </p>
        <p className="font-chalk text-lg md:text-xl text-muted-foreground mt-1">
          University of Galway &nbsp;·&nbsp; 2023 – 2027
        </p>
        <p className="font-mono text-xs text-muted-foreground/50 mt-2 leading-relaxed">
          Actuarial Science · Statistical Modelling · Econometrics · Derivatives Pricing
        </p>
      </motion.div>

      {/* Links */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="flex flex-wrap justify-center gap-5 font-mono text-xs"
      >
        <a href="mailto:d.moran46@universityofgalway.ie" className="chalk-yellow hover:opacity-80 transition-opacity">
          ✉ email
        </a>
        <span className="text-muted-foreground">·</span>
        <a href="https://www.linkedin.com/in/darragh-moran-40b24b337/" target="_blank" rel="noopener noreferrer" className="chalk-blue hover:opacity-80 transition-opacity">
          φ LinkedIn
        </a>
        <span className="text-muted-foreground">·</span>
        <a href="https://github.com/darraghmoran2025" target="_blank" rel="noopener noreferrer" className="chalk-green hover:opacity-80 transition-opacity">
          Fₙ GitHub
        </a>
      </motion.div>

      {/* Fibonacci sequence — compact, decorative */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.35 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="font-mono text-xs chalk-yellow mt-8 tracking-widest text-center"
      >
        1 · 1 · 2 · 3 · 5 · 8 · 13 · 21 · 34 · …
      </motion.p>
    </div>
  </section>
);

export default HeroSection;
