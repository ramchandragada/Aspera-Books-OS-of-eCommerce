import Link from "next/link";
import { Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TIERS, TIER_ORDER } from "@/content/tiers";
import { formatINR, cn } from "@/lib/utils";

export function PricingCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {TIER_ORDER.map((slug) => {
        const tier = TIERS[slug];
        const bullets = tier.included.slice(0, compact ? 3 : 5);
        return (
          <Card
            key={slug}
            className={cn(
              "relative flex flex-col",
              tier.featured && "border-primary shadow-card",
            )}
          >
            {tier.badge && (
              <div className="absolute -top-3 left-6">
                <Badge variant="default">{tier.badge}</Badge>
              </div>
            )}
            <CardHeader>
              <CardTitle>{tier.name}</CardTitle>
              <CardDescription>{tier.tagline}</CardDescription>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-3xl font-semibold tracking-tight">
                  {formatINR(tier.price)}
                </span>
                <span className="text-sm text-muted-foreground">{tier.priceUnit}</span>
              </div>
            </CardHeader>
            <CardContent className="flex grow flex-col">
              <ul className="space-y-2.5 text-sm">
                {bullets.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 grow" />
              <Button asChild variant={tier.featured ? "default" : "secondary"} className="w-full">
                <Link href={`/${tier.slug}`}>Learn more</Link>
              </Button>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
