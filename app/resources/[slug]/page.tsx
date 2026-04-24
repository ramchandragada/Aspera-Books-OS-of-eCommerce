import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { Section } from "@/components/marketing/section";
import { Button } from "@/components/ui/button";
import { MiniMarkdown } from "@/lib/mini-markdown";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { allPosts, getPost } from "@/content/posts";
import { waUrl } from "@/lib/whatsapp";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return allPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return buildMetadata({ title: "Not found", description: "Post not found", path: "/resources" });
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/resources/${post.slug}`,
  });
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.url}/resources/${post.slug}`,
  };

  return (
    <>
      <article className="container-prose py-10 md:py-16">
        <Link
          href="/resources"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          All resources
        </Link>
        <div className="mx-auto mt-6 max-w-3xl">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{formatDate(post.publishedAt)}</span>
            <span>·</span>
            <span>{post.readingMinutes} min read</span>
            <span>·</span>
            <span>{post.author}</span>
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">{post.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{post.description}</p>

          <div className="mt-10">
            <MiniMarkdown source={post.body} />
          </div>

          <div className="mt-12 rounded-xl border border-border bg-muted/30 p-6 md:p-8">
            <h2 className="text-xl font-semibold">Need help with this, specifically?</h2>
            <p className="mt-2 text-muted-foreground">
              WhatsApp us a line about your situation — we'll read it and reply within the hour.
            </p>
            <Button asChild variant="whatsapp" className="mt-5">
              <a href={waUrl("blog")} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" aria-hidden /> Open WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </article>
      <Section eyebrow="Keep reading" title="Related resources">
        <div className="grid gap-5 md:grid-cols-3">
          {allPosts()
            .filter((p) => p.slug !== post.slug)
            .slice(0, 3)
            .map((p) => (
              <Link
                key={p.slug}
                href={`/resources/${p.slug}`}
                className="rounded-xl border border-border bg-card p-5 shadow-soft transition-colors hover:border-primary/40"
              >
                <div className="text-xs text-muted-foreground">
                  {formatDate(p.publishedAt)} · {p.readingMinutes} min read
                </div>
                <h3 className="mt-2 font-semibold leading-snug">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
              </Link>
            ))}
        </div>
      </Section>
      <Script
        id={`jsonld-article-${post.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
