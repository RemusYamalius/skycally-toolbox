import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BlogPostLayout } from "@/components/blog-post-layout";
import { getBlogPostBySlug } from "@/lib/blog";
import { buildPageMeta } from "@/lib/seo";

const post = getBlogPostBySlug("how-we-test-every-skycally-tool")!;

export const Route = createFileRoute("/blog/how-we-test-every-skycally-tool")({
  head: () => {
    const base = buildPageMeta({
      title: post.title,
      description: post.description,
      path: post.path,
      ogType: "article",
    });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            author: { "@type": "Organization", name: "Skycally", url: "https://skycally.com" },
            publisher: {
              "@type": "Organization",
              name: "Skycally",
              url: "https://skycally.com",
              logo: { "@type": "ImageObject", url: "https://skycally.com/logo.png" },
            },
            url: `https://skycally.com${post.path}`,
            description: post.description,
          }),
        },
      ],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  return (
    <BlogPostLayout post={post}>
      <p>
        A free tool is only useful if it works when you open it: on your phone, in your browser, with your file. And if
        it handles anything personal, you should know where that data goes. So before any tool is published on Skycally,
        it goes through three checks. This page explains what they are, why we do them, and what happens when something
        still slips through.
      </p>

      <h2>Check 1: does it work on a phone?</h2>
      <p>
        A large share of people open online tools on a phone, often with a file they just received in a chat or an
        email. A tool that only works well on a wide desktop screen fails exactly those people. So we test every new
        tool on a phone before it goes live. On a small screen we look at the things that tend to break first: whether
        the layout fits without sideways scrolling, whether the buttons can be tapped comfortably, whether you can pick
        a file or use the camera when the tool needs one, and whether you can save or copy the result at the end.
      </p>

      <h2>Check 2: does it work in more than one browser?</h2>
      <p>
        Browsers do not behave identically. A feature that works in one can behave differently, or not at all, in
        another, especially for things like file handling, downloads, audio and the camera. That is why we do not stop
        at the first browser where a tool works. We try it in several, and we fix or clearly explain any difference we
        find before publishing.
      </p>

      <h2>Check 3: where does your data go?</h2>
      <p>
        This is the check that matters most to us. Most Skycally tools process your input on your own device, so your
        files are not uploaded. A few tools need a server or an outside service to work: the AI tools send your text or
        prompt to an AI provider, the invoice generator sends an invoice through our server only when you choose to
        email it, and the link shortener stores the link you create so it can redirect. For every tool we decide which
        of the two it is, and we make sure the page and our <Link to="/privacy">privacy policy</Link> describe it
        honestly. If you want to verify a tool yourself, our article on{" "}
        <Link to="/blog/why-we-rejected-5-tool-ideas">red flags in free online tools</Link> shows a one-minute test.
      </p>

      <h2>What a tool page should give you</h2>
      <p>
        Beyond working, a tool page should make sense on its own. That means short instructions on how to use the tool,
        answers to the questions people ask most often, and no surprises: no account required, and no watermark added to
        your result. If a limit exists, it should be stated before you start, not after.
      </p>

      <h2>What we cannot promise</h2>
      <p>
        Because most of our tools run on your own device, their speed depends on that device. A very large video or a
        long PDF can be slow on an older phone, and a browser may run out of memory on files that are too big for it. We
        test with realistic files, but we cannot test every device, so we would rather say this openly than pretend
        every tool works the same everywhere.
      </p>

      <h2>When something still breaks</h2>
      <p>
        No amount of testing catches everything. If a tool misbehaves on your device or your browser, or if a page says
        something that does not match what the tool actually does, please <Link to="/contact">send us a message</Link>.
        Tell us which tool, which device and browser you used, and what happened. That is the most useful kind of
        report, because it lets us reproduce the problem and fix it. We read every message.
      </p>

      <div className="mt-6">
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold !text-primary-foreground !no-underline transition hover:opacity-90"
        >
          Browse all tools <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </BlogPostLayout>
  );
}
