export type Post = {
  slug: string;
  title: string;
  description: string;
  author: string;
  publishedAt: string;
  readingMinutes: number;
  tags: string[];
  body: string;
};

export const posts: Post[] = [
  {
    slug: "gst-suspended-what-to-do",
    title: "What to do if your GST gets suspended — step by step",
    description:
      "A plain-English walkthrough for e-commerce sellers: why it happens, what the officer wants, and how to file revocation without getting rejected.",
    author: "GSTCO Books team",
    publishedAt: "2026-04-01",
    readingMinutes: 8,
    tags: ["GST", "Compliance"],
    body: `
## Why GSTINs get suspended

The GST officer suspends a registration when something in the compliance trail looks broken. The common triggers are:

- Returns not filed for six or more continuous months
- Books of accounts not maintained as required under **Section 35 of the CGST Act**
- Mismatch between filed returns and what the marketplace has reported as TCS
- Address verification failing at the principal place of business

The moment your GSTIN is suspended, your marketplace (Amazon, Flipkart, Meesho, JioMart) stops releasing your payouts. That's the real pain.

## Step 1: read the notice carefully

The Show Cause Notice (SCN) — usually **Form GST REG-17** — lists the exact reasons. Don't panic. Screenshot it, send it to us on WhatsApp, and we'll tell you within the hour what's being asked and how serious it is.

## Step 2: reconstruct your books

If the officer thinks your books are missing, you need to show otherwise. You don't need the original bookkeeper's files. We rebuild from:

- Bank statements (all business current accounts, last 12 months)
- Marketplace settlement reports (read-only seller login is enough)
- GST returns already filed

This is authoritative data — the officer accepts it.

## Step 3: draft the response and revocation

Within the window the notice gives you (usually 7 working days), you submit:

1. A written reply answering every point raised
2. **Form GST REG-21** — the revocation application

If the officer is satisfied, the GSTIN is restored. That usually takes 7–15 days from filing.

## Step 4: follow up until payouts resume

Restoration shows on the GST portal first. Marketplaces usually catch up within 48–72 hours. If they don't, we raise a ticket with the seller-support team and cite the restoration order.

## What it costs

Government fees for revocation are minimal. Professional fees for the reconstruction and response — which is the real work — run around **₹30,000 per state**. If you have the same problem in 3+ states, we bundle it with a 15% discount.

## Don't wait

Every week your GSTIN is suspended, your working capital is locked. Send us the notice on WhatsApp — we'll tell you what we'd do, what it would cost, and how long it would take. No obligation.
`,
  },
  {
    slug: "books-of-accounts-section-35",
    title: "Books of accounts for e-commerce sellers — what Section 35 actually requires",
    description:
      "The law says you must keep books. But what does that mean for someone who sells on Amazon and Flipkart? Here's the short, honest answer.",
    author: "GSTCO Books team",
    publishedAt: "2026-03-20",
    readingMinutes: 6,
    tags: ["Compliance", "Bookkeeping"],
    body: `
## The short version

Under **Section 35 of the CGST Act**, every registered person must maintain the following — at the principal place of business, for at least 72 months:

- Production or manufacture of goods (if applicable)
- Inward and outward supply of goods or services
- Stock of goods
- Input tax credit availed
- Output tax payable and paid
- Relevant documents (invoices, bills of supply, delivery challans, credit/debit notes, receipt vouchers, payment vouchers)

For an e-commerce seller, that translates to a standard set of books: sales ledger, purchase ledger, stock register, bank ledger, and tax ledgers.

## What the officer actually asks for

In practice, during an assessment or verification, the officer wants to see:

1. **Sales reconciliation** — marketplace settlement totals reconciling to GSTR-1 and GSTR-3B
2. **Stock register** — opening stock, purchases, sales, closing stock
3. **Purchase register** — with matching input tax credit claimed
4. **TDS / TCS statements** — Section 194-O and Section 52 credits

## Why marketplace sellers get this wrong

The most common mistake is treating the marketplace dashboard as "the books." It isn't. The dashboard shows orders and payouts. It doesn't show:

- Returns adjusted against future payouts
- Commission and fees as expense ledger entries
- Stock valuation under the method you've declared
- Reconciliation between gross sales and taxable value

If your books are just a spreadsheet of marketplace reports, you will fail a verification.

## How to fix it

Either your bookkeeper rebuilds properly, or you hand it to us. Our **Books Standard** plan (₹10,000 per marketplace per month) maintains books in Tally or Zoho Books, reconciled against settlements, with TDS/TCS tracking. **Books Premium** (₹18,000/month flat) adds GSTR-9/9C and monthly MIS on top.

Either way, do not wait for an assessment to find out your books don't hold up.
`,
  },
  {
    slug: "filing-gst-revocation-reg-21",
    title: "How to file GST revocation (GST REG-21) without a rejection",
    description:
      "The revocation form is short. But officers reject sloppy applications all the time. Here's what a well-drafted REG-21 looks like — and the three things that get applications rejected.",
    author: "GSTCO Books team",
    publishedAt: "2026-03-05",
    readingMinutes: 7,
    tags: ["GST", "Rescue"],
    body: `
## What REG-21 is

When your GSTIN has been cancelled or suspended, **Form GST REG-21** is the application to get it restored. It has to be filed within 30 days of the cancellation order (you can apply for extension under specified circumstances).

The form itself is not long. What matters is the supporting documents and reasoning.

## The three common reasons officers reject it

### 1. No evidence that the original reason has been fixed

If the cancellation was for non-filing, the officer expects to see **all** the pending returns filed before the revocation is considered. If it was for missing books, the officer expects reconstructed books attached to the application.

Attach the evidence. Don't just claim it's fixed.

### 2. Mismatch between application and reality

The address in the application must match your principal place of business. The bank account must be active. If any of those have changed since your original registration, update them *before* filing REG-21, not after.

### 3. Weak covering letter

The portal lets you upload a covering letter. Use it. Lay out:

- Why the cancellation happened
- What corrective action you've taken
- What you're doing going forward so it doesn't recur

Officers read these. A crisp, factual covering letter helps. A vague apology does not.

## A well-drafted REG-21 — what's in the envelope

1. The REG-21 form
2. Covering letter (as above)
3. Reconstructed books (if books were the issue)
4. Copies of filed returns (if non-filing was the issue)
5. Bank statement showing active account
6. PAN and Aadhaar of the authorised signatory
7. Power of Attorney if being filed by a representative

## Timeline

Once filed, the officer usually decides within 30 days. Many decide within 7–15 days. You can track status on the GST portal under *Services → User Services → View My Submissions*.

## If you're in this situation right now

See our [Rescue](/rescue) plan. One flat fee per state, 15-day target, and we stay with you until the GSTIN is restored — including any follow-up queries from the officer.
`,
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function allPosts() {
  return [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
