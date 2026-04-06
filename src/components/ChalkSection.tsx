import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  mathSymbol?: string;
  children: ReactNode;
  className?: string;
}

const fibLabel = (n: number) => `F(${n})`;

const ChalkSection = ({ id, title, mathSymbol = "§", children, className = "" }: Props) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className={`py-10 md:py-16 lg:py-24 ${className}`}
  >
    <div className="flex items-baseline gap-3 mb-5">
      <span className="font-mono text-sm chalk-yellow opacity-60">{mathSymbol}</span>
      <h2 className="font-hand text-lg md:text-xl chalk-text text-3d leading-loose">{title}</h2>
    </div>
    {/* Wavy chalk divider */}
    <svg
      viewBox="0 0 400 12"
      height="12"
      width="100%"
      preserveAspectRatio="none"
      className="mb-10 opacity-50"
      aria-hidden
    >
      <path
        d="M0 6 C20 2, 40 10, 60 6 C80 2, 100 10, 120 6 C140 2, 160 10, 180 6 C200 2, 220 10, 240 6 C260 2, 280 10, 300 6 C320 2, 340 10, 360 6 C380 2, 400 10, 400 6"
        fill="none"
        stroke="hsl(42 33% 90% / 0.7)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
    {children}
  </motion.section>
);

export default ChalkSection;
