"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { waUrl } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

function contextFromPath(path: string) {
  if (path === "/") return "home" as const;
  if (path.startsWith("/pricing")) return "pricing" as const;
  if (path.startsWith("/rescue")) return "rescue" as const;
  if (path.startsWith("/filing")) return "filing" as const;
  if (path.startsWith("/books")) return "books" as const;
  if (path.startsWith("/premium")) return "premium" as const;
  if (path.startsWith("/ca-support")) return "ca-support" as const;
  if (path.startsWith("/contact")) return "contact" as const;
  if (path.startsWith("/resources")) return "blog" as const;
  return "home" as const;
}

export function WhatsAppFab() {
  const path = usePathname() ?? "/";
  const ctx = contextFromPath(path);

  return (
    <a
      href={waUrl(ctx)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      onClick={() => track("whatsapp_cta_clicked", { context: ctx, location: "fab" })}
      className="fixed bottom-5 right-5 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 lg:hidden"
    >
      <MessageCircle className="h-6 w-6" aria-hidden />
    </a>
  );
}
