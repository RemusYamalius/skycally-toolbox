import { createFileRoute, Link } from "@tanstack/react-router";
import { buildPageMeta, SITE_URL } from "@/lib/seo";
import { TOOL_COUNT } from "@/lib/tools";

export const Route = createFileRoute("/about")({
  head: () => {
    const title = `About Skycally — Free Online Tools Built by Jamal El Kadiri`;
    const description = `Skycally is a free online toolkit with ${TOOL_COUNT}+ practical tools for images, PDFs, video, audio, calculators and more. Founded by Jamal El Kadiri. Most tools run in your browser, with no account needed.`;
    const base = buildPageMeta({ title, description, path: "/about" });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "About Skycally",
            description,
            url: `${SITE_URL}/about`,
            mainEntity: {
              "@type": "Organization",
              name: "Skycally",
              url: SITE_URL,
              description: `A free online toolkit with ${TOOL_COUNT}+ practical tools. Most run in the browser, with no account needed.`,
              founder: {
                "@type": "Person",
                name: "Jamal El Kadiri",
                jobTitle: "Founder",
              },
              email: "contact@skycally.com",
            },
          }),
        },
      ],
    };
  },
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="max-w-[720px] mx-auto px-4 sm:px-6 py-16 text-[16px] leading-[1.8]">
      <header className="mb-12">
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-tight">About Skycally</h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          Skycally is a free online toolkit of {TOOL_COUNT}+ practical tools for everyday work and play: images, PDFs,
          video, audio, text, calculators, games and more. It has been online for over a year, and most tools run
          directly in your browser, so your files stay on your device.
        </p>
      </header>

      {/* Who is behind Skycally */}
      <section className="mb-10">
        <h2 className="font-display text-2xl font-bold mb-4">Who Is Behind Skycally</h2>
        <p className="text-muted-foreground">
          Skycally was founded and is built by Jamal El Kadiri. I have been building websites and apps since 2012,
          starting with Blogger blogs, then WordPress and several WooCommerce stores, along with mobile apps that made
          those sites easier to use on a phone, and apps for schools and associations.
        </p>
        <p className="text-muted-foreground mt-4">
          AI now makes building faster, but what I care about is the part it cannot replace: testing every tool,
          checking the details, and keeping each page honest about what the tool does and does not do.
        </p>
      </section>

      {/* Mission */}
      <section className="mb-10">
        <h2 className="font-display text-2xl font-bold mb-4">Our Mission</h2>
        <p className="text-muted-foreground">
          Skycally started from a simple idea: useful tools should be easy to find and simple to use, without sign-ups,
          hidden limits or watermarks. It is a platform of practical tools for people who need to get something done,
          whether that is work, study or just having fun.
        </p>
        <p className="text-muted-foreground mt-4">
          Whether you need to compress an image, convert a PDF, calculate compound interest, generate a strong password,
          or extract text from a photo, you will find a focused tool for the job.
        </p>
      </section>

      {/* Privacy first */}
      <section className="mb-10 rounded-2xl border border-border bg-card p-6">
        <h2 className="font-display text-2xl font-bold mb-4">Privacy by Default</h2>
        <p className="text-muted-foreground">
          Most Skycally tools run entirely in your browser, including image compression, PDF tools, OCR and background
          removal. Your files are processed on your device and are{" "}
          <strong className="text-foreground">not sent to us</strong>.
        </p>
        <p className="text-muted-foreground mt-4">
          A few tools need a service to work: the AI writing and image tools send your prompt to an AI provider, the
          Link Shortener stores the links you create, and the Invoice Generator sends an email only if you choose to.
          Each of these tools says so on its page, and our{" "}
          <Link to="/privacy" className="text-foreground underline underline-offset-2 hover:opacity-80">
            Privacy Policy
          </Link>{" "}
          lists them all.
        </p>
      </section>

      {/* How we build and test */}
      <section className="mb-10">
        <h2 className="font-display text-2xl font-bold mb-4">How We Build and Test Tools</h2>
        <p className="text-muted-foreground">
          Before a tool goes live, it is tried on a phone, in more than one browser, and checked for where your data
          goes. You can read how we do it in{" "}
          <Link
            to="/blog/how-we-test-every-skycally-tool"
            className="text-foreground underline underline-offset-2 hover:opacity-80"
          >
            How We Test Every Tool Before It Goes Live
          </Link>
          .
        </p>
        <p className="text-muted-foreground mt-4">
          We also turn ideas down. Some tools are not worth building because they are unsafe or misleading, and we wrote
          about what to watch for in{" "}
          <Link
            to="/blog/why-we-rejected-5-tool-ideas"
            className="text-foreground underline underline-offset-2 hover:opacity-80"
          >
            7 Red Flags in Free Online Tools
          </Link>
          .
        </p>
      </section>

      {/* What we offer */}
      <section className="mb-10">
        <h2 className="font-display text-2xl font-bold mb-4">What We Offer</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { icon: "🖼️", title: "Image Tools", desc: "Compress, convert, upscale, remove backgrounds, and more." },
            { icon: "📄", title: "PDF Tools", desc: "Merge, compress, convert to Word, remove watermarks." },
            {
              icon: "🧮",
              title: "Finance Calculators",
              desc: "Loan, compound interest, mortgage, EMI, car loan, tip.",
            },
            { icon: "🔤", title: "Text & Code", desc: "Word counter, JSON formatter, Base64, Markdown to HTML." },
            { icon: "🎨", title: "Design Utilities", desc: "Color picker, QR generator, password generator." },
            { icon: "🎮", title: "Games & Fun", desc: "Tetris, Chess, 2048, Flappy Bird, Typing Speed Test." },
            { icon: "📡", title: "Network Tools", desc: "IP lookup, DNS leak test, WebRTC leak test, speed test." },
            { icon: "🤖", title: "Smart Tools", desc: "Image to text (OCR), remove background, AI writing helpers." },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-border bg-card p-4">
              <div className="text-2xl mb-2">{item.icon}</div>
              <div className="font-semibold text-sm">{item.title}</div>
              <div className="text-xs text-muted-foreground mt-1">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="mb-10">
        <h2 className="font-display text-2xl font-bold mb-4">Our Principles</h2>
        <ul className="space-y-3 text-muted-foreground">
          <li className="flex gap-3">
            <span className="text-green-400 font-bold shrink-0">✓</span>
            <span>
              <strong className="text-foreground">Free to use.</strong> Every tool is free, with no account needed.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-green-400 font-bold shrink-0">✓</span>
            <span>
              <strong className="text-foreground">Privacy first.</strong> Most tools process files locally in your
              browser, and we tell you clearly when one does not.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-green-400 font-bold shrink-0">✓</span>
            <span>
              <strong className="text-foreground">No watermarks.</strong> Downloads are clean, with no branding added to
              your files.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-green-400 font-bold shrink-0">✓</span>
            <span>
              <strong className="text-foreground">Honest descriptions.</strong> Each page says what a tool does, how to
              use it, and what it cannot do.
            </span>
          </li>
        </ul>
      </section>

      {/* CTA */}
      <section className="rounded-2xl border border-border bg-card p-6 text-center">
        <h2 className="font-display text-xl font-bold mb-2">Ready to get started?</h2>
        <p className="text-muted-foreground text-sm mb-5">Browse all {TOOL_COUNT}+ tools — no signup needed.</p>
        <Link
          to="/tools"
          className="inline-block rounded-xl bg-foreground text-background font-semibold px-6 py-3 hover:opacity-90 transition"
        >
          Explore all tools →
        </Link>
      </section>

      {/* Contact */}
      <section className="mt-10 text-sm text-muted-foreground text-center">
        <p>
          Questions or suggestions?{" "}
          <Link to="/contact" className="text-foreground underline underline-offset-2 hover:opacity-80">
            Get in touch
          </Link>{" "}
          — we read every message at contact@skycally.com.
        </p>
      </section>
    </div>
  );
}
