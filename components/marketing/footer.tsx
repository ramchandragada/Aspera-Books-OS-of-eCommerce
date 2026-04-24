import Link from "next/link";
import { Phone, MessageCircle, Mail } from "lucide-react";
import { Logo } from "@/components/marketing/logo";
import { site } from "@/lib/site";
import { waUrl, telUrl } from "@/lib/whatsapp";

const cols: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Services",
    links: [
      { href: "/filing", label: "Filing Lite" },
      { href: "/books", label: "Books Standard" },
      { href: "/premium", label: "Books Premium" },
      { href: "/ca-support", label: "CA Add-on" },
      { href: "/rescue", label: "Rescue Reconstruction" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/resources", label: "Resources" },
      { href: "https://thegstco.com", label: "thegstco.com" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/terms", label: "Terms of service" },
      { href: "/privacy", label: "Privacy policy" },
      { href: "/refund", label: "Refund policy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-muted/40">
      <div className="container-prose py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
              Books, GST filing, and local CA support for India's e-commerce sellers. A service line
              of {site.legalName}.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-sm">
              <a
                href={waUrl("home")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                WhatsApp {site.phoneDisplay}
              </a>
              <a
                href={telUrl()}
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {site.phoneDisplay}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <Mail className="h-4 w-4" aria-hidden />
                {site.email}
              </a>
            </div>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold">{col.title}</h4>
              <ul className="mt-4 space-y-2 text-sm">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <p>Made for Indian e-commerce sellers.</p>
        </div>
      </div>
    </footer>
  );
}
