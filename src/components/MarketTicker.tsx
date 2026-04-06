import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TICKERS = [
  { symbol: "^GSPC",    label: "S&P 500",  decimals: 2 },
  { symbol: "^ISEQ",    label: "ISEQ",     decimals: 2 },
  { symbol: "EURUSD=X", label: "EUR/USD",  decimals: 4 },
  { symbol: "^VIX",     label: "VIX",      decimals: 2 },
];

interface TickerData {
  label: string;
  price: number;
  change: number;
  decimals: number;
}

/** Direct Yahoo Finance fetch — works on localhost, blocked by CORS in production. */
async function fetchDirect(): Promise<TickerData[]> {
  const results = await Promise.allSettled(
    TICKERS.map(async ({ symbol, label, decimals }) => {
      const r = await fetch(
        `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=1d&interval=1d`,
        { signal: AbortSignal.timeout(8000) }
      );
      if (!r.ok) return null;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const json = (await r.json()) as any;
      const meta = json?.chart?.result?.[0]?.meta;
      if (!meta) return null;
      const price: number = meta.regularMarketPrice;
      const prev: number  = meta.previousClose ?? meta.chartPreviousClose ?? price;
      return { label, price, change: ((price - prev) / prev) * 100, decimals };
    })
  );
  return results
    .map((r) => (r.status === "fulfilled" ? r.value : null))
    .filter(Boolean) as TickerData[];
}

/** Vercel Edge Function proxy — CORS-safe in production. */
async function fetchProxy(): Promise<TickerData[]> {
  const r = await fetch("/api/market", { signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error("proxy error");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const json = (await r.json()) as any;
  return (json.data ?? []).filter(Boolean) as TickerData[];
}

export default function MarketTicker() {
  const [data, setData]           = useState<TickerData[]>([]);
  const [updatedAt, setUpdatedAt] = useState("");
  const [loading, setLoading]     = useState(true);

  const refresh = async () => {
    let tickers: TickerData[] = [];

    // 1. Try the server-side proxy (works in production on Vercel)
    try {
      tickers = await fetchProxy();
    } catch {
      // 2. Fallback to direct fetch (works on localhost where CORS is relaxed)
      try {
        tickers = await fetchDirect();
      } catch {
        /* both failed — leave tickers empty for graceful degradation */
      }
    }

    setData(tickers);
    setUpdatedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    setLoading(false);
  };

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, 60_000);
    return () => clearInterval(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <p className="font-mono text-xs text-muted-foreground/35 mt-8 animate-pulse">
        // fetching market data…
      </p>
    );
  }

  if (data.length === 0) {
    return (
      <p className="font-mono text-xs text-muted-foreground/25 mt-8">
        // market data unavailable
      </p>
    );
  }

  return (
    <div className="mt-10">
      <p className="font-mono text-xs text-muted-foreground/50 mb-4">
        // live market snapshot
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {data.map((t, i) => {
          const up = t.change >= 0;
          return (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="bg-card/40 border border-border rounded p-4 hover:border-accent/30 transition-colors"
            >
              <p className="font-mono text-xs text-muted-foreground/60 mb-2 tracking-wide">
                {t.label}
              </p>
              <p className="font-hand text-sm chalk-text leading-loose">
                {t.price.toLocaleString("en-US", {
                  minimumFractionDigits: t.decimals,
                  maximumFractionDigits: t.decimals,
                })}
              </p>
              <p
                className="font-mono text-xs mt-1.5"
                style={{ color: up ? "hsl(var(--chalk-green))" : "hsl(var(--chalk-pink))" }}
              >
                {up ? "▲" : "▼"} {up ? "+" : ""}{t.change.toFixed(2)}%
              </p>
            </motion.div>
          );
        })}
      </div>

      <p className="font-mono text-xs text-muted-foreground/25 mt-3">
        // {updatedAt} · refreshes every 60 s · Yahoo Finance
      </p>
    </div>
  );
}
