import { motion } from "framer-motion";
import ChalkSection from "./ChalkSection";
import TiltCard from "./TiltCard";

const roles = [
  {
    title: "Chief Operating Officer & Co-Founder",
    org: "University of Galway Student Managed Fund",
    date: "January 2025 – Present",
    points: [
      <><strong>Co-Founded</strong> University of Galway SMF. Coordinated and led a team of 50+. <strong>Secured</strong> brokerage with leading firm Davy. <strong>Raised</strong> seed capital: <strong>+€17,000</strong> for operational expenses and <strong>+€13,000</strong> for investment, bringing total <strong>funds raised</strong> to <strong>+€35,000</strong>. <strong>Built</strong> and <strong>designed</strong> the SMF's <a href="https://universityofgalwaysmf.com/" target="_blank" rel="noopener noreferrer" className="chalk-blue underline hover:opacity-80">Website</a> in TypeScript.</>,
      <>Drafted Governance and Investor Policy Statements outlining the Fund's <strong>investment approach</strong>. Completed <strong>Equity Research</strong> and <strong>Capital Markets</strong> training with Davy. Compiled an equity research report on logistics companies across North America and globally, assessing the impact of market-shock events.</>,
    ],
    color: "chalk-orange",
  },
  {
    title: "Founder & President",
    org: "Finance Society",
    date: "January 2025 – Present",
    points: [
      <><strong>Founded</strong> University of Galway Finance Society: grew membership to <strong>600+</strong> by collaborating with committee members and university stakeholders.</>,
      <>Planned, promoted, and hosted <strong>30+ events</strong> including industry guest speakers, achieving <strong>600+ total attendees</strong> and <strong>100,000+</strong> impressions across social media channels.</>,
    ],
    color: "chalk-pink",
  },
];

const LeadershipSection = () => (
  <ChalkSection id="leadership" title="Leadership Experience">
    <div className="space-y-10">
      {roles.map((role, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.15, duration: 0.5 }}
        >
          <TiltCard className="bg-card/30 border border-border rounded p-4 md:p-6">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
              <h3 className={`font-hand text-xs md:text-sm leading-loose ${role.color}`}>{role.title}</h3>
            </div>
            <p className="font-chalk text-2xl text-muted-foreground mb-1">{role.org}</p>
            <p className="font-mono text-xs text-muted-foreground mb-4">{`// ${role.date}`}</p>
            <ul className="space-y-2">
              {role.points.map((p, j) => (
                <li key={j} className="font-chalk text-xl text-foreground/85 flex gap-2">
                  <span className="chalk-yellow mt-1 shrink-0">∴</span>
                  <span className="[&>strong]:text-foreground [&>strong]:font-semibold">{p}</span>
                </li>
              ))}
            </ul>
          </TiltCard>
        </motion.div>
      ))}
    </div>
  </ChalkSection>
);

export default LeadershipSection;
