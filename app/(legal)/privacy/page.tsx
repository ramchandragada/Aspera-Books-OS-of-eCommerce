import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy policy",
  description: "Privacy policy for GSTCO Books.",
  path: "/privacy",
});

export default function Privacy() {
  return (
    <>
      <h1>Privacy policy</h1>
      <p className="text-sm text-muted-foreground">Last updated: April 2026 — draft, pending legal review.</p>
      <h2>What we collect</h2>
      <p>
        When you enquire, we collect your name, phone number, email, and details about your
        e-commerce setup (GSTINs, marketplaces, current situation). When you become a customer, we
        additionally collect business records, bank statements, and marketplace access required to
        deliver the service.
      </p>
      <h2>How we use it</h2>
      <p>
        Only to deliver the service, respond to your queries, and meet our legal obligations. We do
        not sell your data, and we do not share it with other sellers, competitors, or marketing
        lists.
      </p>
      <h2>Who we share it with</h2>
      <p>
        The GST portal and, where authorised, your marketplace. Authorised processors (hosting,
        email, analytics, CRM) under confidentiality. Government authorities when required by law.
      </p>
      <h2>How long we keep it</h2>
      <p>
        As long as we have an active engagement with you, and for a further 72 months as required
        under Section 35 of the CGST Act. You may request deletion of enquiry data that did not
        lead to an engagement at any time.
      </p>
      <h2>Your rights</h2>
      <p>
        You can request a copy of your data, corrections, or deletion. Write to us at the contact
        email below.
      </p>
    </>
  );
}
