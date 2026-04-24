import * as React from "react";

function renderInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    const chunk = match[0];
    if (chunk.startsWith("**")) {
      parts.push(<strong key={key++}>{chunk.slice(2, -2)}</strong>);
    } else if (chunk.startsWith("[")) {
      const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(chunk);
      if (m) {
        parts.push(
          <a key={key++} href={m[2]} className="text-primary hover:underline">
            {m[1]}
          </a>,
        );
      }
    } else if (chunk.startsWith("`")) {
      parts.push(
        <code key={key++} className="rounded bg-muted px-1.5 py-0.5 text-[0.9em]">
          {chunk.slice(1, -1)}
        </code>,
      );
    }
    lastIndex = match.index + chunk.length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

type Block =
  | { kind: "h2"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "p"; text: string };

function blocksFromMarkdown(src: string): Block[] {
  const lines = src.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i] ?? "";

    if (line.trim() === "") {
      i++;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push({ kind: "h2", text: line.slice(3).trim() });
      i++;
      continue;
    }
    if (line.startsWith("### ")) {
      blocks.push({ kind: "h3", text: line.slice(4).trim() });
      i++;
      continue;
    }

    if (/^- /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^- /.test(lines[i] ?? "")) {
        items.push((lines[i] ?? "").slice(2).trim());
        i++;
      }
      blocks.push({ kind: "ul", items });
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i] ?? "")) {
        items.push((lines[i] ?? "").replace(/^\d+\.\s/, "").trim());
        i++;
      }
      blocks.push({ kind: "ol", items });
      continue;
    }

    const para: string[] = [line];
    i++;
    while (
      i < lines.length &&
      (lines[i] ?? "").trim() !== "" &&
      !(lines[i] ?? "").startsWith("## ") &&
      !(lines[i] ?? "").startsWith("### ") &&
      !/^- /.test(lines[i] ?? "") &&
      !/^\d+\.\s/.test(lines[i] ?? "")
    ) {
      para.push(lines[i] ?? "");
      i++;
    }
    blocks.push({ kind: "p", text: para.join(" ").trim() });
  }

  return blocks;
}

export function MiniMarkdown({ source }: { source: string }) {
  const blocks = blocksFromMarkdown(source.trim());
  return (
    <div className="prose prose-zinc max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-foreground">
      {blocks.map((block, idx) => {
        switch (block.kind) {
          case "h2":
            return <h2 key={idx}>{renderInline(block.text)}</h2>;
          case "h3":
            return <h3 key={idx}>{renderInline(block.text)}</h3>;
          case "ul":
            return (
              <ul key={idx}>
                {block.items.map((it, j) => (
                  <li key={j}>{renderInline(it)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={idx}>
                {block.items.map((it, j) => (
                  <li key={j}>{renderInline(it)}</li>
                ))}
              </ol>
            );
          case "p":
            return <p key={idx}>{renderInline(block.text)}</p>;
        }
      })}
    </div>
  );
}
