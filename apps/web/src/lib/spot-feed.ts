const DIRECT_TIMEOUT_MS = 8_000;
const PAGE_TIMEOUT_MS = 12_000;

const PAGE_URL = {
  XAU: "https://gold-api.com/.data",
  XAG: "https://gold-api.com/assets/silver.data",
} as const;

export async function fetchMetalSpot(
  symbol: "XAU" | "XAG",
): Promise<{ price: number; updatedAt: string } | null> {
  const direct = await fetchDirect(symbol);
  if (direct) return direct;
  return fetchFromPublicPage(symbol);
}

async function fetchDirect(symbol: "XAU" | "XAG"): Promise<{ price: number; updatedAt: string } | null> {
  try {
    const response = await fetch(`https://api.gold-api.com/price/${symbol}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(DIRECT_TIMEOUT_MS),
    });
    if (!response.ok) return null;
    const body: unknown = await response.json();
    return quoteFromRecord(body, symbol);
  } catch {
    return null;
  }
}

async function fetchFromPublicPage(
  symbol: "XAU" | "XAG",
): Promise<{ price: number; updatedAt: string } | null> {
  try {
    const response = await fetch(PAGE_URL[symbol], {
      cache: "no-store",
      headers: { Accept: "text/x-script" },
      signal: AbortSignal.timeout(PAGE_TIMEOUT_MS),
    });
    if (!response.ok) return null;
    const payload = await response.text();
    const tree = decodeSingleFetch(payload);
    return findQuote(tree, symbol);
  } catch (error) {
    console.error(`${symbol} public page read failed`, error instanceof Error ? error.message : error);
    return null;
  }
}

function quoteFromRecord(
  body: unknown,
  symbol: "XAU" | "XAG",
): { price: number; updatedAt: string } | null {
  if (!isRecord(body) || body.symbol !== symbol) return null;
  const price = typeof body.price === "number" ? body.price : Number(body.price);
  if (!Number.isFinite(price) || price <= 0) return null;
  return { price, updatedAt: typeof body.updatedAt === "string" ? body.updatedAt : "" };
}

function decodeSingleFetch(payload: string): unknown {
  const line = payload.split("\n", 1)[0] ?? "";
  const root = JSON.parse(line) as unknown;
  if (!Array.isArray(root) || root.length === 0) return null;
  return resolveNode(root[0], root);
}

function resolveNode(value: unknown, root: unknown[]): unknown {
  if (Array.isArray(value)) return value.map((item) => resolveNode(item, root));
  if (!isRecord(value)) return value;
  const resolved: Record<string, unknown> = {};
  for (const [rawKey, rawIndex] of Object.entries(value)) {
    if (!rawKey.startsWith("_") || typeof rawIndex !== "number") continue;
    const key = root[Number(rawKey.slice(1))];
    if (typeof key !== "string") continue;
    resolved[key] = resolveNode(root[rawIndex], root);
  }
  return resolved;
}

function findQuote(value: unknown, symbol: "XAU" | "XAG"): { price: number; updatedAt: string } | null {
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = findQuote(item, symbol);
      if (found) return found;
    }
    return null;
  }
  if (!isRecord(value)) return null;
  const quote = quoteFromRecord(value, symbol);
  if (quote) return quote;
  for (const child of Object.values(value)) {
    const found = findQuote(child, symbol);
    if (found) return found;
  }
  return null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
