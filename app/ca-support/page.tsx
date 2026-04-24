import type { Metadata } from "next";
import { TierPage } from "@/components/marketing/tier-page";
import { buildMetadata } from "@/lib/seo";
import { TIERS } from "@/content/tiers";

export const metadata: Metadata = buildMetadata({
  title: `${TIERS["ca-support"].name} — local CA in every state you sell in`,
  description:
    "Add a named CA in each state where you hold a GSTIN. They handle notices, hearings, and assessments locally. ₹1,000 per state per month.",
  path: "/ca-support",
});

export default function Page() {
  return <TierPage slug="ca-support" />;
}
