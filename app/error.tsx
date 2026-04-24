"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container-prose py-24 text-center">
      <div className="mx-auto max-w-md">
        <div className="text-sm font-semibold uppercase tracking-wider text-destructive">Something broke</div>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">We'll fix it.</h1>
        <p className="mt-3 text-muted-foreground">
          Try again, or WhatsApp us if you keep seeing this. Your work on the page is not lost.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button onClick={() => reset()}>Try again</Button>
          <Button asChild variant="secondary">
            <Link href="/">Go home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
