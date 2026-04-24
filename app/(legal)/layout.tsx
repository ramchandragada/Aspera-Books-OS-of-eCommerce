export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <article className="container-prose py-14 md:py-20">
      <div className="prose prose-zinc mx-auto max-w-3xl prose-headings:font-semibold prose-headings:tracking-tight">
        {children}
      </div>
    </article>
  );
}
