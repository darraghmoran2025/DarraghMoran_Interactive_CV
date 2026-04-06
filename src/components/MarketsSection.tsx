import { motion } from "framer-motion";
import ChalkSection from "./ChalkSection";
import MarketTicker from "./MarketTicker";
import TiltCard from "./TiltCard";

const competitions = [
  {
    name: "Chicago Mercantile Exchange University Trading Competition",
    date: "October 2025 – November 2025",
    result: "🏆 National Winner in Ireland",
    detail: (
      <>National Winner in Ireland: Placed <strong>top 10% globally</strong> and created the <strong>top performing portfolio</strong> out of all Irish university students. Deployed an event-driven strategy utilising futures contracts and options.</>
    ),
    color: "chalk-yellow",
  },
  {
    name: "Euronext Trading Competition",
    date: "March 2025 – April 2025",
    result: "🏆 National Winner in Ireland",
    detail: (
      <>Executed trades that created the <strong>top performing portfolio in Ireland</strong>. Maintained portfolio value despite market fluctuations and managed risk effectively. Competed against national winners from <strong>1,000+</strong> competitors in the European final; portfolio presented to a panel of industry experts.</>
    ),
    color: "chalk-blue",
  },
  {
    name: "UCC Investment Competition",
    date: "February 2025",
    result: "🥈 Second Place – Team Lead",
    detail: (
      <>Presented a portfolio on the topic of AI and its role in the market. Conducted equity research. Competed against university teams throughout Ireland, placing <strong>second</strong> out of <strong>210 entrants</strong>.</>
    ),
    color: "chalk-pink",
  },
];

const MarketsSection = () => (
  <ChalkSection id="markets" title="Market Experience" mathSymbol="F(3)">
    <div className="grid md:grid-cols-3 gap-6">
      {competitions.map((c, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.12, duration: 0.5 }}
          style={{ perspective: "1000px" }}
        >
          <TiltCard className="bg-card/50 border border-border rounded p-4 md:p-6 hover:border-accent/40 transition-colors">
            <p className="font-mono text-xs text-muted-foreground mb-2">{c.date}</p>
            <h3 className={`font-hand text-[10px] leading-normal ${c.color} mb-2`}>{c.name}</h3>
            <p className="font-chalk text-xl chalk-green mb-3">{c.result}</p>
            <p className="font-chalk text-lg text-foreground/75 [&>strong]:text-foreground [&>strong]:font-semibold">{c.detail}</p>
          </TiltCard>
        </motion.div>
      ))}
    </div>

    <MarketTicker />
  </ChalkSection>
);

export default MarketsSection;
