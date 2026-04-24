"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { site } from "@/lib/site";
import { recommend, type CalculatorInput } from "@/lib/pricing";
import { formatINR, cn } from "@/lib/utils";
import { track } from "@/lib/analytics";

type Situation = CalculatorInput["situation"];

function parseFromUrl(search: string): CalculatorInput {
  const params = new URLSearchParams(search);
  const gstins = Number(params.get("gstins") ?? 3);
  const marketplaces = Number(params.get("marketplaces") ?? 1);
  const situation = (params.get("situation") ?? "fine") as Situation;
  return {
    gstins: Number.isFinite(gstins) ? gstins : 3,
    marketplaces: Number.isFinite(marketplaces) ? marketplaces : 1,
    situation: ["fine", "notice", "suspended"].includes(situation) ? situation : "fine",
  };
}

export function PricingCalculator() {
  const [input, setInput] = React.useState<CalculatorInput>({
    gstins: 3,
    marketplaces: 1,
    situation: "fine",
  });

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    setInput(parseFromUrl(window.location.search));
  }, []);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    params.set("gstins", String(input.gstins));
    params.set("marketplaces", String(input.marketplaces));
    params.set("situation", input.situation);
    const url = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, "", url);
  }, [input]);

  const rec = React.useMemo(() => recommend(input), [input]);

  const update = (patch: Partial<CalculatorInput>) => {
    setInput((prev) => {
      const next = { ...prev, ...patch };
      track("pricing_calculator_interacted", next);
      return next;
    });
  };

  const inHousePerYear = 360000;
  const primaryQuote = rec.quotes.find((q) => q.slug === rec.primary);
  const savings =
    primaryQuote && primaryQuote.annual < inHousePerYear ? inHousePerYear - primaryQuote.annual : 0;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr]">
      <Card>
        <CardContent className="p-6 md:p-8">
          <h3 className="text-lg font-semibold">Your setup</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Drag the sliders. The plan recommendation updates in real time.
          </p>

          <div className="mt-8 space-y-7">
            <div>
              <div className="mb-2 flex items-baseline justify-between">
                <label className="text-sm font-medium">Number of GSTINs</label>
                <span className="text-sm font-semibold tabular-nums">{input.gstins}</span>
              </div>
              <Slider
                min={1}
                max={20}
                step={1}
                value={[input.gstins]}
                onValueChange={([v]) => v !== undefined && update({ gstins: v })}
                aria-label="Number of GSTINs"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                One per state you're registered in.
              </p>
            </div>

            <div>
              <div className="mb-2 flex items-baseline justify-between">
                <label className="text-sm font-medium">Marketplaces you sell on</label>
                <span className="text-sm font-semibold tabular-nums">{input.marketplaces}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {site.marketplaces.map((m, i) => {
                  const on = i < input.marketplaces;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => update({ marketplaces: i + 1 })}
                      className={cn(
                        "rounded-md border px-3 py-2 text-sm transition-colors",
                        on
                          ? "border-primary bg-primary-light text-primary"
                          : "border-border bg-white text-muted-foreground hover:border-primary/40",
                      )}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">Current situation</label>
              <div className="mt-2 grid gap-2">
                {(
                  [
                    { value: "fine", label: "Everything is fine — just exploring" },
                    { value: "notice", label: "I got a notice" },
                    { value: "suspended", label: "My GSTIN is suspended" },
                  ] as { value: Situation; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => update({ situation: opt.value })}
                    className={cn(
                      "rounded-md border px-4 py-3 text-left text-sm transition-colors",
                      input.situation === opt.value
                        ? "border-primary bg-primary-light"
                        : "border-border bg-white hover:border-primary/40",
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-5">
        <Card className={cn("border-primary shadow-card")}>
          <CardContent className="p-6 md:p-8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <Badge variant="soft">Recommended for you</Badge>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                  {primaryQuote?.name}
                </h3>
              </div>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{rec.reason}</p>

            {primaryQuote && (
              <div className="mt-6 rounded-lg bg-primary-light/60 p-5">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-semibold tracking-tight">
                    {formatINR(primaryQuote.annual)}
                  </span>
                  <span className="text-sm text-muted-foreground">/year</span>
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {formatINR(primaryQuote.monthly)}/month · {primaryQuote.breakdown}
                </div>
              </div>
            )}

            {savings > 0 && (
              <div className="mt-5 inline-flex items-start gap-2 rounded-md border border-border bg-muted/40 p-3 text-sm text-muted-foreground">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <span>
                  A full-time in-house accountant costs around {formatINR(inHousePerYear)}/year. You
                  save about <span className="font-semibold text-foreground">{formatINR(savings)}</span>{" "}
                  and still get a team on WhatsApp.
                </span>
              </div>
            )}

            <Button asChild className="mt-6 w-full" size="lg">
              <Link href={`/${rec.primary}#start`} onClick={() => track("tier_card_clicked", { tier: rec.primary })}>
                Start {primaryQuote?.name} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
          </CardContent>
        </Card>

        {rec.rescue && (
          <Card className="border-accent/40">
            <CardContent className="p-6">
              <Badge variant="accent">Rescue needed</Badge>
              <h3 className="mt-3 text-lg font-semibold">One-time rescue: {formatINR(rec.rescue.total)}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                For {rec.rescue.states} state{rec.rescue.states > 1 ? "s" : ""}
                {rec.rescue.discountPct > 0 ? ` — ${rec.rescue.discountPct}% bundle discount applied.` : "."}
                {" "}Separate from the monthly plan above.
              </p>
              <Button asChild variant="secondary" className="mt-4 w-full">
                <Link href="/rescue">See Rescue details</Link>
              </Button>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardContent className="p-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Compare side by side (annual)
            </h4>
            <ul className="mt-4 space-y-3">
              {rec.quotes.map((q) => (
                <li
                  key={q.slug}
                  className={cn(
                    "flex items-center justify-between rounded-md border px-3 py-2.5 text-sm",
                    q.slug === rec.primary ? "border-primary bg-primary-light/40" : "border-border",
                  )}
                >
                  <div>
                    <div className="font-medium">{q.name}</div>
                    <div className="text-xs text-muted-foreground">{q.breakdown}</div>
                  </div>
                  <div className="text-right tabular-nums">
                    <div className="font-semibold">{formatINR(q.annual)}</div>
                    <div className="text-xs text-muted-foreground">/year</div>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
