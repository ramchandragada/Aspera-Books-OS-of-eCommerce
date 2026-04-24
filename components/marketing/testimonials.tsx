import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import { testimonials } from "@/content/testimonials";

export function Testimonials() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {testimonials.map((t) => (
        <Card key={t.quote} className="flex flex-col">
          <CardContent className="flex grow flex-col p-6">
            <Quote className="h-6 w-6 text-primary" aria-hidden />
            <p className="mt-4 grow text-base leading-relaxed">{t.quote}</p>
            <div className="mt-5 text-sm">
              <div className="font-medium">{t.author}</div>
              <div className="text-muted-foreground">
                {t.category} · {t.city}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
