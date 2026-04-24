import type { Metadata } from "next";
import { PricingCalculator } from "@/components/calculator/pricing-calculator";
import { PricingCards } from "@/components/marketing/pricing-cards";
import { Section } from "@/components/marketing/section";
import { FaqSection } from "@/components/marketing/faq";
import { LeadForm } from "@/components/forms/lead-form";
import { pricingFaqs } from "@/content/faqs";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Pricing — see what you'll pay, instantly",
  description:
    "Tell us how many GSTINs and which marketplaces you sell on. We'll show you the right plan and the exact annual cost — no phone call needed to see a number.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <section className="border-b border-border bg-muted/20">
        <div className="container-prose py-14 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              See your price before you talk to us
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground leading-relaxed">
              No sales-call gatekeeping. Drag the sliders — we'll recommend the plan that fits and
              show the exact annual cost.
            </p>
          </div>
        </div>
      </section>

      <Section>
        <PricingCalculator />
      </Section>

      <Section
        eyebrow="All plans"
        title="Side-by-side"
        intro="Quick reference of the four monthly plans. Rescue is a separate one-time service."
      >
        <PricingCards />
      </Section>

      <Section
        id="start"
        eyebrow="Start"
        title="Lock your plan"
        intro="Pick your plan above and tell us about your setup. We'll WhatsApp within the hour to confirm scope and onboard."
      >
        <div className="mx-auto max-w-2xl">
          <LeadForm source="PRICING" />
        </div>
      </Section>

      <Section eyebrow="FAQ" title="Pricing — the short answers" align="center">
        <FaqSection items={pricingFaqs} id="pricing" />
      </Section>
    </>
  );
}
