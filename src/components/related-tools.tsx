import { Link } from "@tanstack/react-router";
import { BookOpen, ArrowRight } from "lucide-react";
import { ToolCard } from "./tool-card";
import { getRelatedTools } from "@/lib/related-tools";
import { blogPosts } from "@/lib/blog";

export function RelatedTools({ currentSlug }: { currentSlug: string }) {
  const related = getRelatedTools(currentSlug);
  const guides = blogPosts.filter((post) => post.ctaToolSlug === currentSlug);
  if (related.length === 0 && guides.length === 0) return null;

  return (
    <>
      {guides.length > 0 && (
        <section className="mt-16" aria-labelledby="tool-guides-heading">
          <header className="mb-6">
            <h2 id="tool-guides-heading" className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {guides.length === 1 ? "Read the guide" : "Read the guides"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Learn how this tool works and how to get better results.
            </p>
          </header>
          <ul className="grid gap-4 sm:grid-cols-2">
            {guides.map((post) => (
              <li key={post.slug}>
                <Link
                  to={post.path}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground/30"
                >
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="block">
                    <span className="block font-semibold leading-snug">{post.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{post.description}</span>
                    <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium">
                      Read the guide{" "}
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {related.length > 0 && (
        <section className="mt-16">
          <header className="mb-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">You might also like</h2>
            <p className="mt-1 text-sm text-muted-foreground">Other tools you might find useful.</p>
          </header>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((tool, i) => (
              <ToolCard key={tool.slug} tool={tool} index={i} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
