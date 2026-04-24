import { formatNumber } from "@/lib/utils";
import { site } from "@/lib/site";

export function TrustBar() {
  const items = [
    { value: `${formatNumber(site.stats.sellers)}+`, label: "e-commerce sellers served" },
    { value: `${formatNumber(site.stats.gstins)}+`, label: "GSTINs under management" },
    { value: `${site.stats.states}`, label: "states covered" },
    { value: `${site.stats.offices}`, label: "offices on the ground" },
  ];

  return (
    <div className="border-y border-border bg-muted/40">
      <div className="container-prose grid grid-cols-2 gap-6 py-8 md:grid-cols-4 md:gap-4">
        {items.map((it) => (
          <div key={it.label} className="text-center md:text-left">
            <div className="text-2xl font-semibold tracking-tight md:text-3xl">{it.value}</div>
            <div className="mt-1 text-xs text-muted-foreground md:text-sm">{it.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
