import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of service",
  description: "Terms of service for GSTCO Books.",
  path: "/terms",
});

export default function Terms() {
  return (
    <>
      <h1>Terms of service</h1>
      <p className="text-sm text-muted-foreground">Last updated: April 2026 — draft, pending legal review.</p>
      <h2>1. Who we are</h2>
      <p>
        GSTCO Books is a service line of Aspera Technologies Pvt Ltd ("we", "us"). These terms
        govern your use of this website and any services you subscribe to.
      </p>
      <h2>2. Services</h2>
      <p>
        We provide GST filing, bookkeeping, and CA representation services to e-commerce sellers in
        India. Specific scope is confirmed in the engagement letter issued when you start a plan.
      </p>
      <h2>3. Fees and billing</h2>
      <p>
        Fees are as published on the pricing page at the time of subscription. Monthly plans are
        billed in advance. Government fees, penalties, and late fees are not included in our fees.
      </p>
      <h2>4. Your responsibilities</h2>
      <p>
        You agree to provide accurate and timely information — including bank statements, marketplace
        access, and identity documents — required to deliver the service. Delays in providing
        information may cause delays in filings, for which we are not liable.
      </p>
      <h2>5. Limitation of liability</h2>
      <p>
        Our aggregate liability under any plan is limited to the fees paid by you for the three
        months preceding the event giving rise to the claim. We are not liable for penalties or
        interest levied by authorities due to incorrect or delayed information provided by you.
      </p>
      <h2>6. Cancellation</h2>
      <p>
        Monthly plans may be cancelled at any month-end with 15 days' written notice. Rescue
        engagements are one-time and non-refundable once work begins.
      </p>
      <h2>7. Governing law</h2>
      <p>These terms are governed by Indian law. Disputes are subject to the courts of Pune, Maharashtra.</p>
    </>
  );
}
