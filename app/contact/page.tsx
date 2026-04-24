import type { Metadata } from "next";
import { MessageCircle, Phone, Mail } from "lucide-react";
import { Section } from "@/components/marketing/section";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/forms/lead-form";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { waUrl, telUrl } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  title: "Contact — WhatsApp, phone, or leave a message",
  description:
    "Reach GSTCO Books on WhatsApp, phone, or email. Average WhatsApp response time is under an hour during business hours.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="container-prose py-14 md:py-20">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Talk to us</h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              The fastest way is WhatsApp. We reply within an hour during business hours. Prefer
              a call or email? Those work too.
            </p>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          <Card>
            <CardContent className="flex h-full flex-col p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary-light text-primary">
                <MessageCircle className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="text-lg font-semibold">WhatsApp</h3>
              <p className="mt-1 grow text-sm text-muted-foreground">
                Usually the fastest. We reply in under an hour on working days.
              </p>
              <Button asChild variant="whatsapp" className="mt-5">
                <a href={waUrl("contact")} target="_blank" rel="noopener noreferrer">
                  Open WhatsApp
                </a>
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex h-full flex-col p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary-light text-primary">
                <Phone className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="text-lg font-semibold">Phone</h3>
              <p className="mt-1 grow text-sm text-muted-foreground">
                Mon–Sat, 10am–7pm IST. If we miss your call we ring back the same day.
              </p>
              <Button asChild variant="secondary" className="mt-5">
                <a href={telUrl()}>{site.phoneDisplay}</a>
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex h-full flex-col p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary-light text-primary">
                <Mail className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="text-lg font-semibold">Email</h3>
              <p className="mt-1 grow text-sm text-muted-foreground">
                For documents and longer questions. Expect a reply within one working day.
              </p>
              <Button asChild variant="secondary" className="mt-5">
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section
        eyebrow="Or leave a message"
        title="We'll reach out to you"
        intro="Quick form — you'll hear from us on WhatsApp first, then a call if you prefer."
      >
        <div className="mx-auto max-w-2xl">
          <LeadForm source="CONTACT" heading="Leave your details" />
        </div>
      </Section>
    </>
  );
}
