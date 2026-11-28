import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Clock, Globe, ShieldCheck, Smartphone, UserX, Mail, Check, Quote } from "lucide-react";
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

const HIGHLIGHTS = [
  { icon: Clock, label: "Online for over a year" },
  { icon: Globe, label: "Most tools run in your browser" },
  { icon: UserX, label: "No account needed" },
];

const EXPERIENCE = ["Blogger", "WordPress", "WooCommerce", "Mobile apps", "Apps for schools & associations"];

const OFFER = [
  { icon: "🖼️", title: "Image Tools", desc: "Compress, convert, upscale, remove backgrounds, and more." },
  { icon: "📄", title: "PDF Tools", desc: "Merge, compress, convert to Word, remove watermarks." },
  { icon: "🧮", title: "Finance Calculators", desc: "Loan, compound interest, mortgage, EMI, car loan, tip." },
  { icon: "🔤", title: "Text & Code", desc: "Word counter, JSON formatter, Base64, Markdown to HTML." },
  { icon: "🎨", title: "Design Utilities", desc: "Color picker, QR generator, password generator." },
  { icon: "🎮", title: "Games & Fun", desc: "Tetris, Chess, 2048, Flappy Bird, Typing Speed Test." },
  { icon: "📡", title: "Network Tools", desc: "IP lookup, DNS leak test, WebRTC leak test, speed test." },
  { icon: "🤖", title: "Smart Tools", desc: "Image to text (OCR), remove background, AI writing helpers." },
];

const TEST_STEPS = [
  { icon: Smartphone, title: "Phone check", desc: "Every tool is tried on a phone before it goes live." },
  { icon: Globe, title: "More than one browser", desc: "We check that it behaves the same in different browsers." },
  { icon: ShieldCheck, title: "Where your data goes", desc: "We check what stays on your device and what does not." },
  { icon: Check, title: "Honest description", desc: "The page says what the tool does and what it cannot do." },
];

const PRINCIPLES = [
  { title: "Free to use.", text: "Every tool is free, with no account needed." },
  {
    title: "Privacy first.",
    text: "Most tools process files locally in your browser, and we tell you clearly when one does not.",
  },
  { title: "No watermarks.", text: "Downloads are clean, with no branding added to your files." },
  {
    title: "Honest descriptions.",
    text: "Each page says what a tool does, how to use it, and what it cannot do.",
  },
];

function FounderPhoto() {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className="w-32 h-32 sm:w-40 sm:h-40 rounded-full flex items-center justify-center text-4xl font-bold text-white shrink-0"
        style={{ background: "linear-gradient(135deg, var(--cyan-brand), var(--violet-brand))" }}
        role="img"
        aria-label="Jamal El Kadiri"
      >
        JK
      </div>
    );
  }
  return (
    <img
      src="/jamal-el-kadiri.jpg"
      alt="Jamal El Kadiri, founder of Skycally"
      width={160}
      height={160}
      loading="lazy"
      onError={() => setFailed(true)}
      className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover shrink-0 ring-4 ring-background shadow-lg"
    />
  );
}

function AboutPage() {
  return (
    <div className="pb-16">
      {/* Hero */}
      <header className="relative overflow-hidden border-b border-border">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse at 20% 0%, color-mix(in oklab, var(--cyan-brand) 18%, transparent), transparent 60%), radial-gradient(ellipse at 90% 100%, color-mix(in oklab, var(--violet-brand) 18%, transparent), transparent 60%)",
          }}
        />
        <div className="relative max-w-[900px] mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">About Skycally</p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mt-4 text-balance">
            Practical free tools,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, var(--cyan-brand), var(--violet-brand))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              built with care
            </span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Skycally is a free online toolkit of {TOOL_COUNT}+ practical tools for everyday work and play: images, PDFs,
            video, audio, text, calculators, games and more.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 rounded-xl bg-foreground text-background font-semibold px-6 py-3 hover:opacity-90 transition"
            >
              Explore tools <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card font-semibold px-6 py-3 hover:bg-accent transition"
            >
              <Mail className="w-4 h-4" /> Contact us
            </Link>
          </div>
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            {HIGHLIGHTS.map((h) => (
              <li key={h.label} className="inline-flex items-center gap-2">
                <h.icon className="w-4 h-4" style={{ color: "var(--cyan-brand)" }} />
                {h.label}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="max-w-[900px] mx-auto px-4 sm:px-6 text-[16px] leading-[1.8]">
        {/* Mission */}
        <section className="mt-14 text-center max-w-2xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-muted-foreground">
            Skycally started from a simple idea: useful tools should be easy to find and simple to use, without
            sign-ups, hidden limits or watermarks. It is a platform for people who need to get something done, whether
            that is work, study or just having fun.
          </p>
        </section>

        {/* Founder note */}
        <section className="mt-14" aria-labelledby="founder-heading">
          <h2 id="founder-heading" className="font-display text-2xl sm:text-3xl font-bold mb-6 text-center">
            A Note From the Founder
          </h2>
          <figure className="rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-[10rem_1fr] justify-items-center sm:justify-items-start gap-6 sm:gap-8">
              <FounderPhoto />
              <div className="text-center sm:text-left">
                <Quote className="w-7 h-7 mx-auto sm:mx-0 mb-3" style={{ color: "var(--cyan-brand)" }} />
                <blockquote className="text-lg leading-relaxed">
                  “I have been building websites and apps since 2012, from Blogger blogs to WordPress, WooCommerce
                  stores, mobile apps for those sites, and apps for schools and associations. AI now makes building
                  faster, but the part it cannot replace is the one I care about most: testing every tool, checking the
                  details, and keeping each page honest about what the tool does and does not do.”
                </blockquote>
                <figcaption className="mt-5">
                  <div className="font-display font-bold text-lg">Jamal El Kadiri</div>
                  <div className="text-sm text-muted-foreground">Founder of Skycally</div>
                </figcaption>
              </div>
            </div>
            <ul className="mt-8 pt-6 border-t border-border flex flex-wrap justify-center sm:justify-start gap-2">
              {EXPERIENCE.map((e) => (
                <li
                  key={e}
                  className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {e}
                </li>
              ))}
            </ul>
          </figure>
        </section>

        {/* What we offer */}
        <section className="mt-14">
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-center">What We Offer</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {OFFER.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="text-2xl mb-2" aria-hidden="true">
                  {item.icon}
                </div>
                <div className="font-semibold text-sm">{item.title}</div>
                <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{item.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Privacy */}
        <section className="mt-14">
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-2 text-center">Privacy by Default</h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-6">
            We tell you plainly where your data goes. Each tool page says so, and our{" "}
            <Link to="/privacy" className="text-foreground underline underline-offset-2 hover:opacity-80">
              Privacy Policy
            </Link>{" "}
            lists every case.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-bold mb-2 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" style={{ color: "var(--cyan-brand)" }} />
                Runs in your browser
              </h3>
              <p className="text-sm text-muted-foreground">
                Most Skycally tools, including image compression, PDF tools, OCR and background removal, process your
                files on your device. Your files are <strong className="text-foreground">not sent to us</strong>.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-bold mb-2 flex items-center gap-2">
                <Globe className="w-5 h-5" style={{ color: "var(--violet-brand)" }} />
                Needs a service
              </h3>
              <p className="text-sm text-muted-foreground">
                A few tools need a service to work: the AI writing and image tools send your prompt to an AI provider,
                the Link Shortener stores the links you create, and the Invoice Generator sends an email only if you
                choose to.
              </p>
            </div>
          </div>
        </section>

        {/* How we test */}
        <section className="mt-14">
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-2 text-center">How We Build and Test Tools</h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-6">
            Before a tool goes live, it goes through four checks.
          </p>
          <ol className="grid sm:grid-cols-2 gap-4">
            {TEST_STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-border bg-card p-5 flex gap-4">
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                  style={{ background: "linear-gradient(135deg, var(--cyan-brand), var(--violet-brand))" }}
                >
                  {i + 1}
                </span>
                <div>
                  <div className="font-semibold flex items-center gap-2">
                    <s.icon className="w-4 h-4 text-muted-foreground" />
                    {s.title}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="text-sm text-muted-foreground text-center mt-5">
            Read the details in{" "}
            <Link
              to="/blog/how-we-test-every-skycally-tool"
              className="text-foreground underline underline-offset-2 hover:opacity-80"
            >
              How We Test Every Tool Before It Goes Live
            </Link>
            , and see what we watch out for in{" "}
            <Link
              to="/blog/why-we-rejected-5-tool-ideas"
              className="text-foreground underline underline-offset-2 hover:opacity-80"
            >
              7 Red Flags in Free Online Tools
            </Link>
            .
          </p>
        </section>

        {/* Principles */}
        <section className="mt-14">
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 text-center">Our Principles</h2>
          <ul className="grid sm:grid-cols-2 gap-4">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="rounded-2xl border border-border bg-card p-5 flex gap-3">
                <Check className="w-5 h-5 shrink-0 mt-0.5 text-green-500" />
                <span className="text-muted-foreground text-[15px] leading-relaxed">
                  <strong className="text-foreground">{p.title}</strong> {p.text}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <section
          className="mt-14 rounded-3xl border border-border p-8 sm:p-10 text-center"
          style={{
            background:
              "linear-gradient(135deg, color-mix(in oklab, var(--cyan-brand) 10%, transparent), color-mix(in oklab, var(--violet-brand) 10%, transparent))",
          }}
        >
          <h2 className="font-display text-2xl font-bold mb-2">Ready to get started?</h2>
          <p className="text-muted-foreground mb-6">Browse all {TOOL_COUNT}+ tools. No account needed.</p>
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 rounded-xl bg-foreground text-background font-semibold px-6 py-3 hover:opacity-90 transition"
          >
            Explore all tools <ArrowRight className="w-4 h-4" />
          </Link>
          <p className="mt-6 text-sm text-muted-foreground">
            Questions or suggestions?{" "}
            <Link to="/contact" className="text-foreground underline underline-offset-2 hover:opacity-80">
              Get in touch
            </Link>{" "}
            at contact@skycally.com. We read every message.
          </p>
        </section>
      </div>
    </div>
  );
}
