import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Refund policy",
  description: "Refund policy for GSTCO Books.",
  path: "/refund",
});

export default function Refund() {
  return (
    <>
      <h1>Refund policy</h1>
      <p className="text-sm text-muted-foreground">Last updated: April 2026 — draft, pending legal review.</p>
      <h2>Monthly plans</h2>
      <p>
        Monthly fees for Filing Lite, Books Standard, Books Premium, and CA Add-on are billed in
        advance. You may cancel with 15 days' written notice at any month-end. We do not pro-rate
        refunds for partial months.
      </p>
      <h2>Rescue engagements</h2>
      <p>
        Rescue Reconstruction fees are paid in full at engagement. Once reconstruction work begins
        (typically within 24 hours of engagement), fees are non-refundable. If we determine before
        starting work that your case does not qualify for rescue, we refund the full fee within 7
        working days.
      </p>
      <h2>Duplicate or erroneous payments</h2>
      <p>
        Duplicate charges or clearly erroneous payments are refunded within 7 working days of
        being reported.
      </p>
    </>
  );
}
