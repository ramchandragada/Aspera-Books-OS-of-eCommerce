import type { Metadata } from "next";
import { Hero } from "@/components/marketing/hero";
import { TrustBar } from "@/components/marketing/trust-bar";
import { ProblemCards } from "@/components/marketing/problem-cards";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { PricingCards } from "@/components/marketing/pricing-cards";
import { MarketplacesStrip } from "@/components/marketing/marketplaces";
import { Testimonials } from "@/components/marketing/testimonials";
import { RescueBanner } from "@/components/marketing/rescue-banner";
import { FaqSection } from "@/components/marketing/faq";
import { Section } from "@/components/marketing/section";
import { LeadForm } from "@/components/forms/lead-form";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeFaqs } from "@/content/faqs";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "GSTCO Books — Books, GST filing & CA support for e-commerce sellers",
  description:
    "File your GST returns on time, keep clean books, and get a local CA in every state you sell in. For Amazon, Flipkart, Meesho and JioMart sellers across India.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />

      <Section
        eyebrow="The common problems"
        title="Which one is bothering you?"
        intro="Most sellers we talk to have one of these three problems. Pick yours — we'll show you the fix."
      >
        <ProblemCards />
      </Section>

      <Section
        id="how-it-works"
        eyebrow="How it works"
        title="Four steps. One team. No chaos."
        intro="You stay on WhatsApp. We do the work. You get a clean set of books and filings on time, every month."
      >
        <HowItWorks />
      </Section>

      <Section
        id="pricing-preview"
        eyebrow="Plans"
        title="Simple, honest pricing"
        intro="Pick the plan that matches your stage. Upgrade or downgrade any month-end — no lock-in."
      >
        <PricingCards />
        <div className="mt-10 flex justify-center">
          <Button asChild variant="secondary" size="lg">
            <Link href="/pricing">
              See full pricing & calculator <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Button>
        </div>
      </Section>

      <Section eyebrow="Where our sellers are">
        <MarketplacesStrip />
        <div className="mt-10">
          <Testimonials />
        </div>
      </Section>

      <RescueBanner />

      <Section
        id="lead"
        eyebrow="Start"
        title="Tell us about your setup"
        intro="One short form. We'll WhatsApp you within an hour with a plan and quote tailored to your GSTINs and marketplaces."
      >
        <div className="mx-auto max-w-2xl">
          <LeadForm source="HOMEPAGE" />
        </div>
      </Section>

      <Section id="faq" eyebrow="FAQ" title="Answers to common questions" align="center">
        <FaqSection items={homeFaqs} id="home" />
      </Section>
    </>
  );
}
