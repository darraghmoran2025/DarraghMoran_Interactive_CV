import { motion } from "framer-motion";
import ChalkSection from "./ChalkSection";
import TiltCard from "./TiltCard";

const technical = ["Python", "C++", "R", "SQL", "TypeScript", "JavaScript", "HTML", "CSS", "LaTeX", "Excel", "PowerPoint", "Word"];
const certs = [
  "AmplifyME Trading Finance Accelerator",
  "Python Data Associate",
  "JPMorgan Quantitative Researcher Job Simulation (Forage)",
  "Citi Sales & Trading Job Simulation (Forage)",
];

const books = [
  "Hall of Mirrors",
  "And The Weak Suffer What They Must?",
  "The Black Swan",
  "Market Wizards",
];

const podcasts = [
  "David McWilliams",
  "Market Maker",
  "Signals & Threads",
];

const hobbies = ["Chess", "Travel", "Poker (Competitive)", "Piano (Grade 5)", "Kilkenomics"];

const SkillsSection = () => (
  <ChalkSection id="skills" title="Skills & Interests" mathSymbol="F(6)">
    <div className="space-y-10">
      {/* Technical & Certs row */}
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <h3 className="font-hand text-xs chalk-blue mb-4 leading-loose">Technical ∈ {`{`}</h3>
          <div className="flex flex-wrap gap-3 pl-4">
            {technical.map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="font-mono text-xs px-3 py-1.5 rounded bg-secondary border border-border chalk-text hover:border-accent/50 transition-colors cursor-default"
              >
                {s}
              </motion.span>
            ))}
          </div>
          <p className="font-hand text-xs chalk-blue mt-3 leading-loose">{`}`}</p>
        </div>

        <div>
          <h3 className="font-hand text-xs chalk-pink mb-4 leading-loose">Certificates</h3>
          <ul className="space-y-2">
            {certs.map((c, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="font-chalk text-xl text-foreground/85 flex gap-2"
              >
                <span className="chalk-green shrink-0">✓</span>
                <span>{c}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Interests */}
      <div>
        <h3 className="font-hand text-xs chalk-orange mb-4 leading-loose">Interests</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {/* Reading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ perspective: "1000px" }}
          >
            <TiltCard className="bg-card/30 border border-border rounded p-4">
              <p className="font-mono text-xs chalk-yellow mb-2">📚 Reading</p>
              <ul className="space-y-1">
                {books.map((b) => (
                  <li key={b} className="font-chalk text-lg text-foreground/80 italic">
                    "{b}"
                  </li>
                ))}
              </ul>
            </TiltCard>
          </motion.div>

          {/* Podcasts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{ perspective: "1000px" }}
          >
            <TiltCard className="bg-card/30 border border-border rounded p-4">
              <p className="font-mono text-xs chalk-yellow mb-2">🎧 Podcasts</p>
              <ul className="space-y-1">
                {podcasts.map((p) => (
                  <li key={p} className="font-chalk text-lg text-foreground/80">{p}</li>
                ))}
              </ul>
            </TiltCard>
          </motion.div>

          {/* Hobbies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ perspective: "1000px" }}
          >
            <TiltCard className="bg-card/30 border border-border rounded p-4">
              <p className="font-mono text-xs chalk-yellow mb-2">🎯 Hobbies</p>
              <div className="flex flex-wrap gap-2">
                {hobbies.map((h) => (
                  <span key={h} className="font-chalk text-lg text-foreground/80 px-2 py-0.5 bg-secondary/50 rounded">
                    {h}
                  </span>
                ))}
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      {/* Language */}
      <p className="font-mono text-sm text-muted-foreground">
        <span className="chalk-green">lang</span> = "English"
      </p>
    </div>
  </ChalkSection>
);

export default SkillsSection;
