import { motion } from "framer-motion";

const sections = [
  { id: "hero", label: "F(0)", symbol: "φ" },
  { id: "education", label: "F(1)", symbol: "1" },
  { id: "experience", label: "F(2)", symbol: "1" },
  { id: "markets", label: "F(3)", symbol: "2" },
  { id: "leadership", label: "F(4)", symbol: "3" },
  { id: "projects", label: "F(5)", symbol: "5" },
  { id: "skills", label: "F(6)", symbol: "8" },
];

const ChalkNav = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ x: -60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="fixed left-4 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3"
    >
      {sections.map((s, i) => (
        <motion.button
          key={s.id}
          onClick={() => scrollTo(s.id)}
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6 + i * 0.08 }}
          className="group flex items-center gap-2 text-left"
          title={s.label}
        >
          <span className="font-mono text-sm chalk-yellow opacity-60 group-hover:opacity-100 transition-opacity w-6 text-center">
            {s.symbol}
          </span>
          <span className="font-chalk text-sm text-foreground opacity-0 group-hover:opacity-80 transition-opacity whitespace-nowrap">
            {s.label}
          </span>
        </motion.button>
      ))}
    </motion.nav>
  );
};

export default ChalkNav;
