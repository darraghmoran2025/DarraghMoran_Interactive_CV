import { motion } from "framer-motion";
import ChalkSection from "./ChalkSection";
import TiltCard from "./TiltCard";

interface Job {
  title: string;
  company: string;
  date: string;
  points: React.ReactNode[];
  color: string;
}

const jobs: Job[] = [
  {
    title: "Actuarial Analyst Intern",
    company: "Willis Towers Watson",
    date: "January 2026 – Present",
    points: [
      <>Worked as a member of a <strong>team of 15</strong> to produce monthly reports and deliverables for clients. Evaluated and developed risk models for Equities and Investments, taking into account Solvency II and IFRS17 standards.</>,
      <>Updated and validated <strong>market-risk model inputs</strong> in C++ for risk models. <strong>Stress-tested</strong> interest rate and inflation assumptions used in balance-sheet projections.</>,
      <><strong>Developed</strong> an <strong>internal</strong> tool in <strong>C++</strong> to cross-reference client data with death records and <strong>identify</strong> inconsistencies for a Pension Fund, proven to be <strong>90–100%</strong> effective at identifying <strong>excess mortality</strong>.</>,
    ],
    color: "chalk-yellow",
  },
  {
    title: "Archery & Challenge Course Instructor",
    company: "Camp Taconic",
    date: "June 2025 – August 2025",
    points: [
      <>Achieved USA Archery Instructor Level One and ACCT Facilitator Level One Certification, adhering to all health, safety, and ethical standards. Worked on a <strong>team of 10</strong> across a variety of work projects, <strong>learning from on-the-job training</strong>.</>,
    ],
    color: "chalk-blue",
  },
];

const ExperienceSection = () => (
  <ChalkSection id="experience" title="Work Experience">
    <div className="space-y-10">
      {jobs.map((job, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.15, duration: 0.5 }}
        >
          <TiltCard className="border-l-2 border-border pl-6 relative">
            <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-accent" />
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-2">
              <h3 className={`font-hand text-xs md:text-sm leading-loose ${job.color}`}>{job.title}</h3>
              <span className="font-chalk text-2xl text-muted-foreground">@ {job.company}</span>
            </div>
            <p className="font-mono text-xs text-muted-foreground mb-3">{`// ${job.date}`}</p>
            <ul className="space-y-2">
              {job.points.map((p, j) => (
                <li key={j} className="font-chalk text-xl md:text-2xl text-foreground/85 flex gap-2">
                  <span className="chalk-yellow mt-1 shrink-0">→</span>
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

export default ExperienceSection;
