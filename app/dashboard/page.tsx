import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/marketing/section";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Dashboard — coming soon",
  description: "The GSTCO Books customer portal is launching in Phase 2.",
  path: "/dashboard",
  noIndex: true,
});

export default function DashboardPage() {
  return (
    <Section
      align="center"
      title="Dashboard is coming soon"
      intro="We're building a customer portal where you'll see filing status, uploaded documents, and invoices at a glance. Until then, your dedicated accountant is one WhatsApp message away."
    >
      <div className="mt-6 flex justify-center">
        <Button asChild>
          <Link href="/contact">Talk to the team</Link>
        </Button>
      </div>
    </Section>
  );
}
