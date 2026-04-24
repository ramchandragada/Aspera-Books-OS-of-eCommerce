import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";

export function RescueBanner() {
  return (
    <div className="container-prose py-14">
      <Link
        href="/rescue"
        className="group flex flex-col items-start gap-4 rounded-2xl border border-accent/40 bg-gradient-to-br from-amber-50 to-amber-100/40 p-6 transition-colors hover:border-accent md:flex-row md:items-center md:justify-between md:p-8"
      >
        <div className="flex items-start gap-4">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent">
            <AlertTriangle className="h-5 w-5" aria-hidden />
          </div>
          <div>
            <h3 className="text-lg font-semibold md:text-xl">
              Got a GST suspension notice?
            </h3>
            <p className="mt-1 text-sm text-muted-foreground md:text-base">
              We rebuild your books and file revocation — target 15 days. Payouts resume the moment
              your GSTIN is restored.
            </p>
          </div>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform group-hover:translate-x-0.5">
          See Rescue plan <ArrowRight className="h-4 w-4" aria-hidden />
        </div>
      </Link>
    </div>
  );
}
