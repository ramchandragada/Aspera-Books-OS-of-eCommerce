import type { LeadInput } from "@/lib/schemas";

export type CrmResult = { ok: true; id?: string } | { ok: false; error: string };

export async function sendLeadToCrm(lead: LeadInput): Promise<CrmResult> {
  const token = process.env.HUBSPOT_API_TOKEN;
  if (!token) {
    return { ok: false, error: "CRM not configured" };
  }

  try {
    const res = await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        properties: {
          firstname: lead.name.split(" ")[0],
          lastname: lead.name.split(" ").slice(1).join(" ") || "-",
          phone: lead.phone,
          email: lead.email || undefined,
          hs_lead_status: "NEW",
          lifecyclestage: "lead",
          gstco_situation: lead.situation,
          gstco_gstins: lead.numberOfGstins,
          gstco_marketplaces: lead.marketplaces.join(", "),
          gstco_recommended_tier: lead.recommendedTier || "",
          gstco_source: lead.source,
          gstco_page_url: lead.pageUrl || "",
        },
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      return { ok: false, error: `HubSpot ${res.status}: ${text.slice(0, 200)}` };
    }

    const data = (await res.json()) as { id?: string };
    return { ok: true, id: data.id };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Unknown CRM error" };
  }
}
