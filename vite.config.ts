import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import type { Plugin } from "vite";

// Mirrors the tickers in api/market.ts — keeps dev parity with the edge function.
const DEV_TICKERS = [
  { symbol: "^GSPC",    label: "S&P 500",  decimals: 2 },
  { symbol: "^ISEQ",    label: "ISEQ",     decimals: 2 },
  { symbol: "EURUSD=X", label: "EUR/USD",  decimals: 4 },
  { symbol: "^VIX",     label: "VIX",      decimals: 2 },
];

/**
 * Vite dev-only plugin: handles /api/market server-side so Node.js makes
 * the Yahoo Finance requests — no browser CORS restrictions.
 */
function marketApiDev(): Plugin {
  return {
    name: "market-api-dev",
    configureServer(server) {
      server.middlewares.use("/api/market", async (_req, res) => {
        try {
          const settled = await Promise.allSettled(
            DEV_TICKERS.map(async ({ symbol, label, decimals }) => {
              const r = await fetch(
                `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=1d&interval=1d`,
                { headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" } }
              );
              if (!r.ok) return null;
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const json = (await r.json()) as any;
              const meta = json?.chart?.result?.[0]?.meta;
              if (!meta) return null;
              const price = meta.regularMarketPrice as number;
              const prev  = (meta.previousClose ?? meta.chartPreviousClose ?? price) as number;
              return { label, price, change: ((price - prev) / prev) * 100, decimals };
            })
          );
          const data = settled
            .map((r) => (r.status === "fulfilled" ? r.value : null))
            .filter(Boolean);
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ data }));
        } catch {
          res.statusCode = 500;
          res.end(JSON.stringify({ data: [] }));
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), marketApiDev()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
