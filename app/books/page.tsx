import type { Metadata } from "next";
import { TierPage } from "@/components/marketing/tier-page";
import { buildMetadata } from "@/lib/seo";
import { TIERS } from "@/content/tiers";

export const metadata: Metadata = buildMetadata({
  title: `${TIERS.books.name} — ₹10,000 per marketplace per month`,
  description:
    "Clean books built from marketplace settlements, plus filed GST returns. One team on WhatsApp, one monthly fee per marketplace.",
  path: "/books",
});

export default function Page() {
  return <TierPage slug="books" />;
}
