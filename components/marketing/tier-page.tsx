import Link from "next/link";
import Script from "next/script";
import { Check, X, ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/marketing/section";
import { LeadForm } from "@/components/forms/lead-form";
import { TIERS, type TierSlug } from "@/content/tiers";
import { formatINR } from "@/lib/utils";
import { waUrl } from "@/lib/whatsapp";
import { productJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export function TierPage({ slug }: { slug: TierSlug }) {
  const tier = TIERS[slug];
  const url = `${site.url}/${slug}`;

  return (
    <>
      <section className="relative border-b border-border bg-muted/30">
        <div className="container-prose py-14 md:py-20">
          <div className="mx-auto max-w-3xl">
            <Badge variant="soft">{tier.name}</Badge>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              {tier.tagline}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{tier.audience}</p>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-4xl font-semibold tracking-tight">
                {formatINR(tier.price)}
              </span>
              <span className="text-muted-foreground">{tier.priceUnit}</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{tier.billingNote}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="#start">
                  Start this plan <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Button>
              <Button asChild size="lg" variant="whatsapp">
                <a
                  href={waUrl(slug === "ca-support" ? "ca-support" : (slug as "filing" | "books" | "premium"))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Ask on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Section title="What's included" align="left">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-lg font-semibold">Covered in {tier.name}</h3>
              <ul className="space-y-3 text-sm">
                {tier.included.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-lg font-semibold">Not included (set expectations)</h3>
              <ul className="space-y-3 text-sm">
                {tier.notIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-muted-foreground">
                    <X className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section
        eyebrow="Onboarding"
        title="What happens after you start"
        intro="A short, concrete timeline. You always know what's next."
      >
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {tier.onboarding.map((step, i) => (
            <li key={step.step} className="rounded-xl border border-border bg-card p-5 shadow-soft">
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                {step.step}
              </div>
              <div className="mt-2 font-semibold">Step {i + 1}</div>
              <p className="mt-1 text-sm text-muted-foreground">{step.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="start"
        eyebrow="Start"
        title={`Begin ${tier.name}`}
        intro="Tell us about your setup. We'll confirm scope and fees on WhatsApp within an hour."
      >
        <div className="mx-auto max-w-2xl">
          <LeadForm source="SERVICE_PAGE" recommendedTier={tier.slug} />
        </div>
      </Section>

      <Script
        id={`jsonld-product-${slug}`}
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
      <Script
        id={`jsonld-breadcrumb-${slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: site.url },
              { name: tier.name, url },
            ]),
          ),
        }}
      />
    </>
  );
}
