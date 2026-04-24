import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/marketing/section";
import { Card, CardContent } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { offices } from "@/content/offices";

export const metadata: Metadata = buildMetadata({
  title: "About — the team behind GSTCO Books",
  description:
    "GSTCO Books is a service line of Aspera Technologies Pvt Ltd — the same team that runs thegstco.com. 24 offices across 17 states, 8 years in business.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="container-prose py-14 md:py-20">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              The team behind GSTCO Books
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              We're {site.legalName}, the parent of{" "}
              <Link href="https://thegstco.com" className="text-primary hover:underline">
                thegstco.com
              </Link>
              . For the last {site.stats.years} years we've run VPOB services for {" "}
              {site.stats.sellers.toLocaleString("en-IN")}+ e-commerce sellers across India. GSTCO
              Books is what we built next: actual books, actual filings, actual CAs — for the same
              sellers.
            </p>
          </div>
        </div>
      </section>

      <Section eyebrow="Offices" title={`${offices.length} offices across ${site.stats.states} states`}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {offices.map((office) => (
            <Card key={`${office.state}-${office.city}`}>
              <CardContent className="p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {office.state}
                </div>
                <div className="mt-1 text-lg font-semibold">{office.city}</div>
                <div className="mt-1 text-sm text-muted-foreground">{office.address}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
