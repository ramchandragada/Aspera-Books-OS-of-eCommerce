import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/marketing/section";
import { Card, CardContent } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo";
import { allPosts } from "@/content/posts";

export const metadata: Metadata = buildMetadata({
  title: "Resources — plain-English guides for e-commerce sellers",
  description:
    "Short guides on GST filing, books of accounts, suspension and revocation — written for sellers on Amazon, Flipkart, Meesho and JioMart.",
  path: "/resources",
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function ResourcesPage() {
  const posts = allPosts();
  return (
    <>
      <section className="border-b border-border">
        <div className="container-prose py-14 md:py-20">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Resources</h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Short, concrete guides. Written for sellers, not for chartered accountants. No fluff,
              no disclaimers that swallow the advice.
            </p>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Card key={post.slug} className="group">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{formatDate(post.publishedAt)}</span>
                  <span>·</span>
                  <span>{post.readingMinutes} min read</span>
                </div>
                <h2 className="mt-3 text-xl font-semibold leading-snug">
                  <Link
                    href={`/resources/${post.slug}`}
                    className="transition-colors group-hover:text-primary"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {post.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-muted/40 px-2.5 py-0.5 text-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
