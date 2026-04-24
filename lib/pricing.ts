import { RESCUE_BUNDLE_DISCOUNT_PCT, TIERS, type TierSlug } from "@/content/tiers";

export type CalculatorInput = {
  gstins: number;
  marketplaces: number;
  situation: "fine" | "notice" | "suspended";
};

export type TierQuote = {
  slug: TierSlug;
  name: string;
  annual: number;
  monthly: number;
  breakdown: string;
};

export type Recommendation = {
  primary: TierSlug;
  reason: string;
  quotes: TierQuote[];
  rescue?: { states: number; total: number; discountPct: number };
};

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export function quoteFiling(gstins: number): TierQuote {
  const monthly = TIERS.filing.price * Math.max(1, gstins);
  return {
    slug: "filing",
    name: TIERS.filing.name,
    monthly,
    annual: monthly * 12,
    breakdown: `₹1,000 × ${gstins} GSTIN${gstins > 1 ? "s" : ""} × 12 months`,
  };
}

export function quoteBooks(marketplaces: number): TierQuote {
  const mp = Math.max(1, marketplaces);
  const monthly = TIERS.books.price * mp;
  return {
    slug: "books",
    name: TIERS.books.name,
    monthly,
    annual: monthly * 12,
    breakdown: `₹10,000 × ${mp} marketplace${mp > 1 ? "s" : ""} × 12 months`,
  };
}

export function quotePremium(): TierQuote {
  return {
    slug: "premium",
    name: TIERS.premium.name,
    monthly: TIERS.premium.price,
    annual: TIERS.premium.price * 12,
    breakdown: "Flat ₹18,000/month — all marketplaces, up to 10 GSTINs",
  };
}

export function quoteCaAddon(states: number): TierQuote {
  const s = Math.max(1, states);
  const monthly = TIERS["ca-support"].price * s;
  return {
    slug: "ca-support",
    name: TIERS["ca-support"].name,
    monthly,
    annual: monthly * 12,
    breakdown: `₹1,000 × ${s} state${s > 1 ? "s" : ""} × 12 months`,
  };
}

export function quoteRescue(states: number) {
  const s = clamp(states, 1, 20);
  const gross = TIERS.rescue.price * s;
  const discountPct = s >= 3 ? RESCUE_BUNDLE_DISCOUNT_PCT : 0;
  const total = Math.round(gross * (1 - discountPct / 100));
  return { states: s, gross, total, discountPct };
}

export function recommend(input: CalculatorInput): Recommendation {
  const gstins = clamp(input.gstins, 1, 25);
  const marketplaces = clamp(input.marketplaces, 1, 8);

  const filing = quoteFiling(gstins);
  const books = quoteBooks(marketplaces);
  const premium = quotePremium();
  const ca = quoteCaAddon(gstins);

  let primary: TierSlug;
  let reason: string;

  if (marketplaces >= 3 || gstins >= 8) {
    primary = "premium";
    reason =
      marketplaces >= 3
        ? `You sell on ${marketplaces} marketplaces — Premium is flat-rate across all of them.`
        : `With ${gstins} GSTINs, Premium's flat fee works out cheaper than per-marketplace Books.`;
  } else if (marketplaces >= 1 && gstins >= 2) {
    primary = "books";
    reason = "You need real books, not just filings. Standard covers both.";
  } else {
    primary = "filing";
    reason = "Your bookkeeper handles ledgers — we just keep your filings on time.";
  }

  const rescue = input.situation === "suspended" ? quoteRescue(gstins) : undefined;

  return {
    primary,
    reason,
    quotes: [filing, books, premium, ca],
    rescue,
  };
}
