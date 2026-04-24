import Link from "next/link";
import { AlertTriangle, BookX, Building2, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const problems = [
  {
    icon: AlertTriangle,
    title: "GSTIN suspended?",
    desc: "Marketplace payouts on hold. We rebuild your books and file revocation in 15 days.",
    href: "/rescue",
    cta: "See Rescue plan",
  },
  {
    icon: BookX,
    title: "No books of accounts?",
    desc: "Section 35 requires them. We reconstruct from bank and marketplace data.",
    href: "/books",
    cta: "See Books plan",
  },
  {
    icon: Building2,
    title: "No CA in your FC states?",
    desc: "We have offices in 17 states with named CAs you can WhatsApp directly.",
    href: "/ca-support",
    cta: "See CA Add-on",
  },
];

export function ProblemCards() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {problems.map((p) => {
        const Icon = p.icon;
        return (
          <Card key={p.title} className="group flex flex-col">
            <CardContent className="flex grow flex-col p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary-light text-primary">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 grow text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              <Link
                href={p.href}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors group-hover:text-primary-dark"
              >
                {p.cta}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
