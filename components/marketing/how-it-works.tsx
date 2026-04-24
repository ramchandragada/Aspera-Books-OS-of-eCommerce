import { FileText, Link2, CheckCircle2, MessageCircle } from "lucide-react";

const steps = [
  { icon: Link2, title: "Connect", desc: "Share GSTINs, marketplace logins, POA" },
  { icon: FileText, title: "Reconcile", desc: "We sync settlements, clean the books" },
  { icon: CheckCircle2, title: "File", desc: "GST returns filed on time, every month" },
  { icon: MessageCircle, title: "Stay in sync", desc: "One WhatsApp group, real accountant" },
];

export function HowItWorks() {
  return (
    <ol className="grid gap-6 md:grid-cols-4 md:gap-5">
      {steps.map((step, i) => {
        const Icon = step.icon;
        return (
          <li
            key={step.title}
            className="relative rounded-xl border border-border bg-card p-6 shadow-soft"
          >
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary-light text-primary">
              <Icon className="h-5 w-5" aria-hidden />
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Step {i + 1}
            </div>
            <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{step.desc}</p>
          </li>
        );
      })}
    </ol>
  );
}
