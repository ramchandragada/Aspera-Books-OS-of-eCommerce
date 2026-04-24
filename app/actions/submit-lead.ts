"use server";

import { leadSchema, normalizePhone, type LeadInput } from "@/lib/schemas";
import { prisma } from "@/lib/db";
import { sendLeadToCrm } from "@/lib/crm";

export type SubmitLeadResult =
  | { ok: true; id: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

export async function submitLead(input: unknown): Promise<SubmitLeadResult> {
  const parsed = leadSchema.safeParse(input);
  if (!parsed.success) {
    const flat = parsed.error.flatten();
    return {
      ok: false,
      error: "Please fix the highlighted fields.",
      fieldErrors: flat.fieldErrors as Record<string, string[]>,
    };
  }

  const lead: LeadInput = {
    ...parsed.data,
    phone: normalizePhone(parsed.data.phone),
  };

  try {
    if (!process.env.DATABASE_URL) {
      console.warn("[submitLead] DATABASE_URL not set, logging lead:", lead);
      return { ok: true, id: `dev-${Date.now()}` };
    }

    const created = await prisma.lead.create({
      data: {
        name: lead.name,
        phone: lead.phone,
        email: lead.email || null,
        situation:
          lead.situation === "fine" ? "FINE" : lead.situation === "notice" ? "NOTICE" : "SUSPENDED",
        numberOfGstins: lead.numberOfGstins,
        marketplaces: lead.marketplaces,
        recommendedTier: lead.recommendedTier || null,
        preferredTime: lead.preferredTime || null,
        source: lead.source,
        pageUrl: lead.pageUrl || null,
        utmSource: lead.utmSource || null,
        utmMedium: lead.utmMedium || null,
        utmCampaign: lead.utmCampaign || null,
      },
    });

    sendLeadToCrm(lead).catch((e) => console.error("[submitLead] CRM failed:", e));

    return { ok: true, id: created.id };
  } catch (err) {
    console.error("[submitLead] DB error:", err);
    return { ok: false, error: "Something went wrong. Please WhatsApp us instead." };
  }
}
