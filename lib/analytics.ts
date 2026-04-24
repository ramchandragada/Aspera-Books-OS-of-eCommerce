"use client";

type EventName =
  | "pricing_calculator_interacted"
  | "lead_form_started"
  | "lead_form_completed"
  | "whatsapp_cta_clicked"
  | "rescue_cta_clicked"
  | "tier_card_clicked"
  | "phone_cta_clicked";

type Props = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    posthog?: { capture: (event: string, props?: Props) => void };
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function track(event: EventName, props?: Props) {
  if (typeof window === "undefined") return;
  try {
    window.posthog?.capture(event, props);
    window.dataLayer?.push({ event, ...props });
  } catch {
    // swallow — never block UI on analytics
  }
}

export function identify(id: string, traits?: Props) {
  if (typeof window === "undefined") return;
  try {
    (window.posthog as unknown as { identify?: (id: string, traits?: Props) => void })?.identify?.(
      id,
      traits,
    );
  } catch {
    // noop
  }
}
