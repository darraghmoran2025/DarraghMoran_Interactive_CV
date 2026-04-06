/**
 * Vercel Edge Function — proxies Yahoo Finance server-side so the browser
 * never makes a cross-origin request. Deployed automatically at /api/market.
 *
 * Cached for 30 s on the CDN edge (stale-while-revalidate: 60 s).
 */
export const config = { runtime: "edge" };

const TICKERS = [
  { symbol: "^GSPC",    label: "S&P 500",  decimals: 2 },
  { symbol: "^ISEQ",    label: "ISEQ",     decimals: 2 },
  { symbol: "EURUSD=X", label: "EUR/USD",  decimals: 4 },
  { symbol: "^VIX",     label: "VIX",      decimals: 2 },
] as const;

export default async function handler(_req: Request): Promise<Response> {
  const settled = await Promise.allSettled(
    TICKERS.map(async ({ symbol, label, decimals }) => {
      const r = await fetch(
        `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=1d&interval=1d`
      );
      if (!r.ok) return null;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const json = (await r.json()) as any;
      const meta = json?.chart?.result?.[0]?.meta;
      if (!meta) return null;
      const price  = meta.regularMarketPrice  as number;
      const prev   = (meta.previousClose ?? meta.chartPreviousClose ?? price) as number;
      return { label, price, change: ((price - prev) / prev) * 100, decimals };
    })
  );

  const data = settled
    .map((r) => (r.status === "fulfilled" ? r.value : null))
    .filter(Boolean);

  return new Response(JSON.stringify({ data }), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
