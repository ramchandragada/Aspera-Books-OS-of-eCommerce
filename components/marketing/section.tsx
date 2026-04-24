import * as React from "react";
import { cn } from "@/lib/utils";

type Props = {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  align?: "left" | "center";
  className?: string;
  children: React.ReactNode;
};

export function Section({ id, eyebrow, title, intro, align = "left", className, children }: Props) {
  return (
    <section id={id} className={cn("py-16 md:py-24", className)}>
      <div className="container-prose">
        {(eyebrow || title || intro) && (
          <div
            className={cn(
              "mb-10 md:mb-14",
              align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
            )}
          >
            {eyebrow && (
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">
                {eyebrow}
              </div>
            )}
            {title && (
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
            )}
            {intro && <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
