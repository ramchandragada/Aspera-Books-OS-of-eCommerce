export type Faq = { q: string; a: string };

export const homeFaqs: Faq[] = [
  {
    q: "What exactly does GSTCO Books do?",
    a: "We handle GST filing, bookkeeping, and local CA support for e-commerce sellers across every state you sell in. You send us your marketplace and bank data. We keep your books clean and your returns on time.",
  },
  {
    q: "Is this the same company as thegstco.com?",
    a: "Yes. GSTCO Books is a service line of Aspera Technologies Pvt Ltd — the same team that runs thegstco.com and the VPOB service you may already use.",
  },
  {
    q: "How quickly can you start?",
    a: "Filing Lite starts within 3 days. Books Standard starts within 10 days — we need time to pull settlements and reconcile. Rescue cases begin Day 1 with a 15-day target.",
  },
  {
    q: "What do I need to give you?",
    a: "Your GSTINs, marketplace login (read-only seller panel), bank statements, and a digital Power of Attorney so we can file on your behalf. That's it.",
  },
  {
    q: "What if my GST is already suspended?",
    a: "You need Rescue Reconstruction. We rebuild your books from bank and marketplace data, draft the response, and file revocation. Target turnaround is 15 days.",
  },
  {
    q: "Do you have CAs in my state?",
    a: "We operate 24 offices across 17 states. For any state we don't already cover, we assign a partner CA and you get the same direct WhatsApp line.",
  },
  {
    q: "How do I pay?",
    a: "Monthly billing via UPI, netbanking, or card through Razorpay. Rescue cases are one-time. You can cancel a monthly plan anytime.",
  },
  {
    q: "Do you share my data with anyone?",
    a: "Only with the GST portal and, where authorised, your marketplace. We never share your data with other sellers, competitors, or marketing lists.",
  },
];

export const rescueFaqs: Faq[] = [
  {
    q: "My GSTIN is suspended. What happens to my payouts?",
    a: "Your marketplace holds your payouts until your GSTIN is restored. Getting the GSTIN back active is the first priority — and it's exactly what Rescue does.",
  },
  {
    q: "Can you really rebuild books from scratch?",
    a: "Yes. We reconstruct from bank statements and marketplace settlement reports. Both are authoritative records — the officer accepts them as the basis for books.",
  },
  {
    q: "What if the officer rejects the revocation?",
    a: "We file an appeal with the first appellate authority. That's included in the fee for the same state — we see it through.",
  },
  {
    q: "Is ₹30,000 per state fixed?",
    a: "Yes for one or two states. Three or more states get a 15% bundle discount. Government fees and penalties are separate — we tell you exactly what's payable before you pay us.",
  },
];

export const pricingFaqs: Faq[] = [
  {
    q: "Why is Books priced per marketplace and not per GSTIN?",
    a: "Because reconciliation work scales with marketplaces, not GSTINs. Selling on Amazon in 10 states is one set of settlement reports. Adding Flipkart doubles the reconciliation work, no matter how many GSTINs you have.",
  },
  {
    q: "When does Premium make more sense than Books?",
    a: "When you're on 3+ marketplaces, or when you want GSTR-9 / 9C and TDS returns bundled. Our calculator shows the exact crossover for your case.",
  },
  {
    q: "Are there any hidden charges?",
    a: "No. Government fees, penalties, and late fees are always yours (and we tell you before they're due). Our fees are exactly what's on the calculator.",
  },
  {
    q: "Can I switch plans later?",
    a: "Yes, up or down, at any month-end. No lock-in.",
  },
];
