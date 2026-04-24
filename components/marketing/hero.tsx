import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { waUrl } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,#d1fae5_0%,transparent_60%)]"
      />
      <div className="container-prose pt-14 pb-16 md:pt-20 md:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-muted-foreground shadow-soft">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden />
            A service line of Aspera Technologies — makers of thegstco.com
          </div>
          <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Keep your GST active.
            <br />
            <span className="text-primary">We handle the rest.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground leading-relaxed md:text-xl">
            We file your returns, maintain your books, and handle suspension notices — across every
            state you sell in.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/pricing">
                Check my pricing <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
            <Button asChild size="lg" variant="whatsapp">
              <a href={waUrl("home")} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" aria-hidden />
                Talk on WhatsApp
              </a>
            </Button>
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            Start karein — no payment till you see a plan and quote.
          </p>
        </div>
      </div>
    </section>
  );
}
