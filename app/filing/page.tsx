import type { Metadata } from "next";
import { TierPage } from "@/components/marketing/tier-page";
import { buildMetadata } from "@/lib/seo";
import { TIERS } from "@/content/tiers";

export const metadata: Metadata = buildMetadata({
  title: `${TIERS.filing.name} — ₹1,000 per GSTIN per month`,
  description:
    "On-time GSTR-1, GSTR-3B, and 2B reconciliation — across every state you sell in. For sellers who already have a bookkeeper.",
  path: "/filing",
});

export default function Page() {
  return <TierPage slug="filing" />;
}
