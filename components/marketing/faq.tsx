import Script from "next/script";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqJsonLd } from "@/lib/seo";
import type { Faq } from "@/content/faqs";

export function FaqSection({ items, id = "faq" }: { items: Faq[]; id?: string }) {
  return (
    <>
      <Accordion type="single" collapsible className="mx-auto max-w-3xl">
        {items.map((faq, i) => (
          <AccordionItem key={faq.q} value={`item-${i}`}>
            <AccordionTrigger className="text-base md:text-lg">{faq.q}</AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed text-muted-foreground">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <Script
        id={`jsonld-faq-${id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(items)) }}
      />
    </>
  );
}
