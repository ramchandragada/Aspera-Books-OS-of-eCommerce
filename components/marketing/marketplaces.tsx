import { site } from "@/lib/site";

export function MarketplacesStrip() {
  return (
    <div className="rounded-xl border border-border bg-muted/30 px-6 py-8 text-center">
      <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
        Our sellers are on these platforms
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {site.marketplaces.map((m) => (
          <span
            key={m}
            className="text-lg font-semibold tracking-tight text-foreground/70 md:text-xl"
          >
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}
