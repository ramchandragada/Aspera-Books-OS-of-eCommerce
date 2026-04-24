"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { leadSchema, type LeadInput } from "@/lib/schemas";
import { submitLead } from "@/app/actions/submit-lead";
import { waUrl } from "@/lib/whatsapp";
import { site } from "@/lib/site";
import { track } from "@/lib/analytics";

type Props = {
  source?: LeadInput["source"];
  recommendedTier?: string;
  heading?: string;
  sub?: string;
  compact?: boolean;
  defaultSituation?: LeadInput["situation"];
};

const MARKETPLACES = site.marketplaces;

export function LeadForm({
  source = "HOMEPAGE",
  recommendedTier,
  heading = "Get my plan and quote",
  sub = "Takes 30 seconds. We'll WhatsApp you within one working hour.",
  compact = false,
  defaultSituation = "fine",
}: Props) {
  const [submitted, setSubmitted] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [started, setStarted] = React.useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      situation: defaultSituation,
      numberOfGstins: 1,
      marketplaces: [],
      preferredTime: "",
      source,
      recommendedTier: recommendedTier ?? "",
      pageUrl: typeof window !== "undefined" ? window.location.pathname : "",
    },
  });

  const marketplaces = watch("marketplaces") ?? [];

  React.useEffect(() => {
    if (!started) return;
    track("lead_form_started", { source });
  }, [started, source]);

  const onSubmit = async (values: LeadInput) => {
    setServerError(null);
    const res = await submitLead(values);
    if (!res.ok) {
      setServerError(res.error);
      return;
    }
    track("lead_form_completed", { source, recommendedTier });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-border bg-card p-6 md:p-8">
        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary-light text-primary">
          <CheckCircle2 className="h-5 w-5" aria-hidden />
        </div>
        <h3 className="text-xl font-semibold">Got it. We're on it.</h3>
        <p className="mt-2 text-muted-foreground">
          One of our team will WhatsApp you shortly. Want to start the conversation right now?
        </p>
        <Button asChild variant="whatsapp" className="mt-5">
          <a
            href={waUrl(source === "RESCUE" ? "rescue" : "home")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4" aria-hidden /> Open WhatsApp
          </a>
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onFocus={() => !started && setStarted(true)}
      className="rounded-xl border border-border bg-card p-6 shadow-soft md:p-8"
    >
      <div className="mb-5">
        <h3 className="text-xl font-semibold">{heading}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{sub}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" {...register("name")} autoComplete="name" placeholder="e.g. Rohit Jain" />
          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
        </div>

        <div>
          <Label htmlFor="phone">Phone (WhatsApp)</Label>
          <Input
            id="phone"
            {...register("phone")}
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="98xxxxxxxx"
          />
          {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>}
        </div>

        <div>
          <Label htmlFor="email">
            Email <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            {...register("email")}
            placeholder="you@example.com"
          />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
        </div>

        {!compact && (
          <>
            <div>
              <Label htmlFor="numberOfGstins">How many GSTINs?</Label>
              <Input
                id="numberOfGstins"
                type="number"
                min={1}
                max={25}
                {...register("numberOfGstins", { valueAsNumber: true })}
              />
            </div>

            <div>
              <Label htmlFor="situation">Current situation</Label>
              <select
                id="situation"
                {...register("situation")}
                className="flex h-11 w-full rounded-md border border-input bg-white px-3 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 md:text-sm"
              >
                <option value="fine">Everything is fine — just exploring</option>
                <option value="notice">I got a notice</option>
                <option value="suspended">My GSTIN is suspended</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <Label>Marketplaces you sell on</Label>
              <div className="mt-2 flex flex-wrap gap-3">
                {MARKETPLACES.map((m) => {
                  const checked = marketplaces.includes(m);
                  return (
                    <label
                      key={m}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors ${checked ? "border-primary bg-primary-light" : "border-border bg-white hover:border-primary/40"}`}
                    >
                      <Checkbox
                        checked={checked}
                        onChange={(e) => {
                          const next = e.currentTarget.checked
                            ? [...marketplaces, m]
                            : marketplaces.filter((x) => x !== m);
                          setValue("marketplaces", next, { shouldDirty: true });
                        }}
                      />
                      {m}
                    </label>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>

      {serverError && (
        <p className="mt-4 rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          {serverError}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={isSubmitting} className="sm:min-w-48">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending...
            </>
          ) : (
            "Get my plan and quote"
          )}
        </Button>
        <span className="text-xs text-muted-foreground">
          No spam. Your info stays with our team only.
        </span>
      </div>
    </form>
  );
}
