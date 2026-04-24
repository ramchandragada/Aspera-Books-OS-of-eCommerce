export const site = {
  name: "GSTCO Books",
  legalName: "Aspera Technologies Pvt Ltd",
  parent: "thegstco.com",
  tagline: "Books, GST filing, and local CA support for India's e-commerce sellers.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://gstcobooks.com",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+919860114104",
  phoneDisplay: "+91 98601 14104",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "919860114104",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "hello@gstcobooks.com",
  stats: {
    sellers: 6000,
    gstins: 35000,
    states: 17,
    offices: 24,
    years: 8,
  },
  marketplaces: ["Amazon", "Flipkart", "Meesho", "JioMart"] as const,
} as const;

export type Site = typeof site;
