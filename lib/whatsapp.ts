import { site } from "@/lib/site";

type Context =
  | "home"
  | "pricing"
  | "filing"
  | "books"
  | "premium"
  | "ca-support"
  | "rescue"
  | "contact"
  | "blog";

const messages: Record<Context, string> = {
  home: "Hi, I'm an e-commerce seller and I'd like to know more about GSTCO Books.",
  pricing: "Hi, I'd like help picking the right plan for my GST filings and books.",
  filing: "Hi, I'm interested in the Filing Lite plan for my GSTINs.",
  books: "Hi, I'd like to know more about Books Standard for my marketplaces.",
  premium: "Hi, I'd like to know more about Books Premium.",
  "ca-support": "Hi, I need a local CA in the states where I sell.",
  rescue: "Hi, I have a GST suspension notice and I need help with revocation.",
  contact: "Hi, I'd like to talk to someone from GSTCO Books.",
  blog: "Hi, I read your article and I have a question.",
};

export function waUrl(context: Context = "home", extra?: string): string {
  const base = `https://wa.me/${site.whatsapp}`;
  const text = extra ? `${messages[context]}\n\n${extra}` : messages[context];
  return `${base}?text=${encodeURIComponent(text)}`;
}

export function telUrl(): string {
  return `tel:${site.phone}`;
}
