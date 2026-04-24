import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { AlertTriangle, ArrowRight, Clock, FileCheck2, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/marketing/section";
import { FaqSection } from "@/components/marketing/faq";
import { Testimonials } from "@/components/marketing/testimonials";
import { LeadForm } from "@/components/forms/lead-form";
import { rescueFaqs } from "@/content/faqs";
import { TIERS, RESCUE_BUNDLE_DISCOUNT_PCT } from "@/content/tiers";
import { buildMetadata, productJsonLd } from "@/lib/seo";
import { formatINR } from "@/lib/utils";
import { waUrl } from "@/lib/whatsapp";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Rescue Reconstruction — get your suspended GSTIN back",
  description:
    "Got a GST suspension notice or SCN? We rebuild your books from bank and marketplace data, draft the response, and file revocation. Target turnaround: 15 days.",
  path: "/rescue",
});

const timeline = [
  {
    day: "Day 1",
    title: "Notice review",
    detail:
      "You send us the notice or SCN on WhatsApp. We read it, tell you what's being asked, and lock the fee.",
  },
  {
    day: "Day 2–5",
    title: "Books reconstruction",
    detail:
      "Using bank statements and marketplace settlements, we rebuild ledgers and match them to filed returns.",
  },
  {
    day: "Day 6–10",
    title: "Response drafted and filed",
    detail:
      "Written reply to the officer, plus GST REG-21 revocation application — filed through the GST portal.",
  },
  {
    day: "Day 11–15",
    title: "Officer follow-up until restored",
    detail:
      "We liaise with the jurisdictional officer, answer follow-up queries, and confirm restoration.",
  },
];

const requirements = [
  "Last 12 months of bank statements (all current accounts linked to the business)",
  "Marketplace seller login (read-only is fine) or downloaded settlement reports",
  "Copy of the notice / SCN received",
  "PAN, Aadhaar, digital signature (or OTP-enabled authentication)",
  "Power of Attorney for us to file on your behalf",
];

export default function RescuePage() {
  const tier = TIERS.rescue;
  const url = `${site.url}/rescue`;

  return (
    <>
      <section className="relative border-b border-border">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,#fef3c7_0%,transparent_55%)]"
        />
        <div className="container-prose py-14 md:py-20">
          <div className="mx-auto max-w-3xl">
            <Badge variant="accent">
              <AlertTriangle className="mr-1.5 h-3 w-3" aria-hidden />
              Emergency recovery
            </Badge>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              GST suspended?
              <br />
              <span className="text-primary">We rebuild and file revocation — in 15 days.</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              A suspended GSTIN means your marketplace holds your payouts. Getting the GSTIN back
              active is the first priority. We've done this for sellers across 17 states.
            </p>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-4xl font-semibold tracking-tight">{formatINR(tier.price)}</span>
              <span className="text-muted-foreground">{tier.priceUnit}</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              One-time fee. {RESCUE_BUNDLE_DISCOUNT_PCT}% discount if you need rescue across 3 or
              more states. Government fees and penalties are separate — we'll tell you before they're
              due.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="#start">
                  Start rescue now <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Button>
              <Button asChild size="lg" variant="whatsapp">
                <a href={waUrl("rescue")} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Send the notice on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Timeline"
        title="Day 1 to Day 15 — what we do"
        intro="Target 15 working days from notice review to restored GSTIN. We follow up with the officer until it's done."
      >
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {timeline.map((step) => (
            <li key={step.day} className="rounded-xl border border-border bg-card p-5 shadow-soft">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <Clock className="h-3.5 w-3.5" aria-hidden />
                {step.day}
              </div>
              <h3 className="mt-2 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{step.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        eyebrow="What you provide"
        title="Five things, that's it"
        intro="We do not need your accounting files. Bank and marketplace data is authoritative — the officer accepts it as the basis for rebuilt books."
      >
        <Card>
          <CardContent className="p-6 md:p-8">
            <ul className="space-y-3">
              {requirements.map((r) => (
                <li key={r} className="flex items-start gap-3">
                  <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </Section>

      <Section eyebrow="Why this matters">
        <div className="mx-auto max-w-3xl rounded-xl border border-border bg-muted/30 p-6 md:p-8">
          <ShieldCheck className="h-6 w-6 text-primary" aria-hidden />
          <p className="mt-3 text-lg leading-relaxed">
            Your marketplace holds your payouts until your GSTIN is restored. Every week of
            suspension is working capital locked up — inventory you can't restock, ads you can't
            run, salaries you still have to pay. Getting the GSTIN back active is the single most
            valuable thing you can do this month.
          </p>
        </div>
      </Section>

      <Section eyebrow="Sellers we've helped" title="Real cases, real outcomes">
        <Testimonials />
      </Section>

      <Section
        id="start"
        eyebrow="Start rescue"
        title="Tell us about your notice"
        intro="We'll read it within the hour and give you a firm plan — what we'll do, how long it will take, and what it will cost."
      >
        <div className="mx-auto max-w-2xl">
          <LeadForm
            source="RESCUE"
            recommendedTier="rescue"
            heading="Rescue my GSTIN"
            sub="Share your situation. We'll WhatsApp you within the hour."
            defaultSituation="suspended"
          />
        </div>
      </Section>

      <Section eyebrow="FAQ" title="Rescue — the short answers" align="center">
        <FaqSection items={rescueFaqs} id="rescue" />
      </Section>

      <Script
        id="jsonld-product-rescue"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            productJsonLd({
              name: tier.name,
              description: tier.audience,
              price: tier.price,
              url,
            }),
          ),
        }}
      />
    </>
  );
}
