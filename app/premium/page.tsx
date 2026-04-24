import type { Metadata } from "next";
import { TierPage } from "@/components/marketing/tier-page";
import { buildMetadata } from "@/lib/seo";
import { TIERS } from "@/content/tiers";

export const metadata: Metadata = buildMetadata({
  title: `${TIERS.premium.name} — flat ₹18,000/month`,
  description:
    "For sellers across multiple marketplaces. Unlimited marketplace reconciliations, TDS/TCS returns, monthly MIS, GSTR-9/9C included.",
  path: "/premium",
});

export default function Page() {
  return <TierPage slug="premium" />;
}
