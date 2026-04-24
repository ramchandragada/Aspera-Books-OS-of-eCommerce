import { z } from "zod";

export const phoneRegex = /^(\+?91)?[6-9]\d{9}$/;

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Enter a 10-digit Indian mobile number"),
  email: z.string().trim().email("Enter a valid email").optional().or(z.literal("")),
  situation: z.enum(["fine", "notice", "suspended"]),
  numberOfGstins: z.coerce.number().int().min(1).max(25).default(1),
  marketplaces: z.array(z.string()).default([]),
  preferredTime: z.string().trim().max(40).optional().or(z.literal("")),
  source: z
    .enum(["HOMEPAGE", "PRICING", "RESCUE", "SERVICE_PAGE", "CONTACT", "BLOG", "OTHER"])
    .default("HOMEPAGE"),
  pageUrl: z.string().max(300).optional().or(z.literal("")),
  recommendedTier: z.string().max(40).optional().or(z.literal("")),
  utmSource: z.string().max(80).optional().or(z.literal("")),
  utmMedium: z.string().max(80).optional().or(z.literal("")),
  utmCampaign: z.string().max(80).optional().or(z.literal("")),
});

export type LeadInput = z.infer<typeof leadSchema>;

export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return `+${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) return `+91${digits.slice(1)}`;
  return `+${digits}`;
}
