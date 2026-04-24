export type TierSlug = "filing" | "books" | "premium" | "ca-support" | "rescue";

export type Tier = {
  slug: TierSlug;
  name: string;
  tagline: string;
  price: number;
  priceUnit: string;
  billingNote: string;
  audience: string;
  included: string[];
  notIncluded: string[];
  onboarding: { step: string; detail: string }[];
  featured?: boolean;
  badge?: string;
};

export const TIERS: Record<TierSlug, Tier> = {
  filing: {
    slug: "filing",
    name: "Filing Lite",
    tagline: "Just keep my GSTINs active.",
    price: 1000,
    priceUnit: "per GSTIN / month",
    billingNote: "Billed monthly. Cancel anytime.",
    audience:
      "Sellers who already have a bookkeeper but need reliable, on-time GST filing across every state they sell in.",
    included: [
      "GSTR-1 filing every month",
      "GSTR-3B filing every month",
      "GSTR-2B reconciliation (input tax credit match)",
      "Nil returns for dormant GSTINs",
      "Late-fee and interest calculation",
      "Filing acknowledgement shared on WhatsApp",
    ],
    notIncluded: [
      "Books of accounts / ledgers",
      "TDS / TCS returns",
      "Annual returns (GSTR-9, 9C)",
      "CA sign-off for financial statements",
    ],
    onboarding: [
      { step: "Day 0", detail: "Share GSTINs, marketplace logins, POA" },
      { step: "Day 1–2", detail: "We sync 6 months of returns history" },
      { step: "Day 3", detail: "You approve the first draft filing" },
      { step: "Day 4 onwards", detail: "We file on time, every month" },
    ],
  },
  books: {
    slug: "books",
    name: "Books Standard",
    tagline: "Clean books, filed returns, one team.",
    price: 10000,
    priceUnit: "per marketplace / month",
    billingNote: "Billed monthly per active marketplace. Cancel anytime.",
    audience:
      "Active sellers who want a real set of books — not just filings — built from marketplace settlement reports.",
    included: [
      "Everything in Filing Lite",
      "Books of accounts (Tally or Zoho Books)",
      "Settlement reconciliation against marketplace payouts",
      "Monthly P&L and balance sheet",
      "TDS (Section 194-O) and TCS tracking",
      "Dedicated accountant on WhatsApp",
    ],
    notIncluded: [
      "CA sign-off on financial statements (add CA Support)",
      "Income-tax return filing",
      "Audit support",
    ],
    onboarding: [
      { step: "Day 0", detail: "Marketplace logins, bank statements, last year's books" },
      { step: "Day 1–5", detail: "We pull 12 months of settlements and reconcile" },
      { step: "Day 6–10", detail: "Books migrated, opening balances locked" },
      { step: "Day 11 onwards", detail: "Monthly close by the 15th, every month" },
    ],
    featured: true,
    badge: "Most popular",
  },
  premium: {
    slug: "premium",
    name: "Books Premium",
    tagline: "Everything, with year-end audit-ready output.",
    price: 18000,
    priceUnit: "per month",
    billingNote: "Flat. Covers all marketplaces and up to 10 GSTINs.",
    audience:
      "Sellers doing ₹2 Cr+ turnover across multiple marketplaces and states who want one bill for everything.",
    included: [
      "Everything in Books Standard",
      "Unlimited marketplaces under one fee",
      "TDS & TCS returns (24Q, 26Q, 27EQ)",
      "Monthly MIS dashboard (by marketplace, by state)",
      "Quarterly business review call",
      "Year-end GSTR-9 / 9C filing included",
    ],
    notIncluded: ["Income-tax return filing", "Tax audit under Sec 44AB"],
    onboarding: [
      { step: "Day 0", detail: "Kick-off call, scope confirmation" },
      { step: "Week 1", detail: "Data migration, chart of accounts setup" },
      { step: "Week 2", detail: "Dashboard live, first MIS delivered" },
      { step: "Ongoing", detail: "Monthly MIS by the 15th, quarterly review calls" },
    ],
  },
  "ca-support": {
    slug: "ca-support",
    name: "CA Add-on",
    tagline: "A local CA in every state you sell in.",
    price: 1000,
    priceUnit: "per state / month",
    billingNote: "Add to any plan. Billed monthly.",
    audience:
      "Sellers who want an actual CA on the ground — for notices, assessments, and state-specific paperwork.",
    included: [
      "Named CA assigned per state",
      "Handles notices, hearings, and assessments",
      "Physical visits to state GST offices when required",
      "Direct WhatsApp line to your CA",
      "Monthly status review",
    ],
    notIncluded: [
      "Separate income-tax representation (scope on request)",
      "Court representation beyond first appellate authority",
    ],
    onboarding: [
      { step: "Day 0", detail: "Tell us which states you sell in" },
      { step: "Day 1–2", detail: "CAs introduced, WhatsApp groups created" },
      { step: "Ongoing", detail: "Your CAs are on call for notices and hearings" },
    ],
  },
  rescue: {
    slug: "rescue",
    name: "Rescue Reconstruction",
    tagline: "Got a suspension notice? We rebuild your books and file revocation.",
    price: 30000,
    priceUnit: "per state",
    billingNote: "One-time. Bundle discount for 3+ states.",
    audience:
      "Sellers whose GSTIN has been suspended or who have received a Show Cause Notice for missing books.",
    included: [
      "Books reconstruction from bank + marketplace data",
      "Response drafting for SCN / suspension",
      "Revocation application (GST REG-21)",
      "Liaison with the jurisdictional officer",
      "Target turnaround: 15 days",
    ],
    notIncluded: [
      "Penalties or late fees payable to the government",
      "Appellate representation beyond revocation",
    ],
    onboarding: [
      { step: "Day 1", detail: "Notice review, scope + fee confirmed" },
      { step: "Day 2–5", detail: "Bank + marketplace data collected, books rebuilt" },
      { step: "Day 6–10", detail: "Response + revocation drafted and filed" },
      { step: "Day 11–15", detail: "Officer follow-up until GSTIN is restored" },
    ],
  },
};

export const RESCUE_BUNDLE_DISCOUNT_PCT = 15;

export const TIER_ORDER: TierSlug[] = ["filing", "books", "premium", "ca-support"];
