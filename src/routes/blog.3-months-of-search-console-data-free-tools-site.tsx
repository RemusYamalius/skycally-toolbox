import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BlogPostLayout } from "@/components/blog-post-layout";
import { getBlogPostBySlug } from "@/lib/blog";
import { buildPageMeta } from "@/lib/seo";

const post = getBlogPostBySlug("3-months-of-search-console-data-free-tools-site")!;

export const Route = createFileRoute("/blog/3-months-of-search-console-data-free-tools-site")({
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
            author: {
              "@type": "Organization",
              name: "Skycally",
              url: "https://skycally.com",
            },
            publisher: {
              "@type": "Organization",
              name: "Skycally",
              url: "https://skycally.com",
              logo: {
                "@type": "ImageObject",
                url: "https://skycally.com/logo.png",
              },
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
        Behind every visit to a free online tool there is a small, specific need: a game to play with friends, a photo
        to bring to life, a document to tidy up. We looked at the searches that bring people to Skycally over the last
        three months to understand what those needs are. We are not publishing exact figures, only the patterns we
        noticed, because the patterns are what help you and help us build better tools.
      </p>

      <h2>People search for the exact thing they want</h2>
      <p>
        Very few visitors arrive by typing a broad word such as "tools". Most type the precise job they want done, in
        plain words: the name of a game, the kind of generator they need, the effect they want on a photo. A tool with a
        clear name and a page that says plainly what it does gets found; a vague one does not. That is why each page on
        Skycally is about one job, with short instructions and answers to the questions people ask most often.
      </p>

      <h2>"Free" and "without login" are part of the search</h2>
      <p>
        One of the clearest patterns is how often people add words like "free", "online" and "without login" to what
        they type. They have been burned before: the tool that asked for an account after the work was done, or the
        "free" result that came back with a watermark. For many visitors, no sign-up is not a bonus, it is the reason
        they click. It is also why we keep our tools usable without an account, and why we wrote about{" "}
        <Link to="/blog/why-we-rejected-5-tool-ideas">the red flags to watch for in free online tools</Link>.
      </p>

      <h2>Games and social tools do very well</h2>
      <p>
        Tools made for groups stand out. People look for ways to run a game night, pick roles for a party game, or add a
        bit of randomness to a conversation, and they often need it right now, on a phone, with friends watching. Our{" "}
        <Link to="/tools/truth-or-dare">Truth or Dare</Link> spinner and{" "}
        <Link to="/tools/role-spinner">Role Spinner</Link> are examples. For these, speed matters more than anything:
        one tap and it works, with nothing to install and nothing to set up.
      </p>

      <h2>Learning through play</h2>
      <p>
        The <Link to="/tools/element-mixer">Element Mixer</Link>, where you combine elements from the periodic table and
        see what compounds they form, attracts a steady stream of curious visitors, many of them searching in words that
        sound like a student or a teacher looking for something hands-on. It tells us that people enjoy science when
        they can touch it, and that a good interactive tool can teach as much as a page of text.
      </p>

      <h2>Quick AI-flavored tasks</h2>
      <p>
        Another group of searches is about doing something that feels new in a few seconds: bringing a still photo to
        life with the <Link to="/tools/image-animator">AI Image Animator</Link>, or trying a webcam experiment such as{" "}
        <Link to="/tools/hand-gesture">Hand Gesture Recognition</Link> that runs right in the browser. These visitors
        are curious and want to try before they commit to anything, which is one more reason a tool that works without
        an account makes such a difference.
      </p>

      <h2>Everyday document chores</h2>
      <p>
        Not everything is playful. A steady share of visitors come to get a small practical job done: writing a quick
        document without opening a big office suite, or fixing something in a PDF. These people want the result and want
        to leave. Nothing about the page should slow them down.
      </p>

      <h2>Who visits, and on what</h2>
      <p>
        Visitors come from many countries. The largest groups are in English-speaking countries and India, with a long
        list of other countries behind them. People use both desktop computers and phones, and the phone share is large,
        which is why every tool has to be comfortable on a small screen. Over the last three months the number of people
        finding Skycally through search has grown steadily, and we do not take that for granted.
      </p>

      <h2>What this means for how we build</h2>
      <ul>
        <li>
          <strong>One clear job per page,</strong> with a name that says what it does.
        </li>
        <li>
          <strong>No account needed,</strong> and no surprises after the work is done.
        </li>
        <li>
          <strong>Fast and phone-friendly,</strong> because many people arrive on a phone with a task in hand.
        </li>
        <li>
          <strong>Honest about data,</strong> so you know what stays on your device. Our{" "}
          <Link to="/blog/how-we-test-every-skycally-tool">testing checklist</Link> explains how we check this.
        </li>
      </ul>

      <h2>Tell us what is missing</h2>
      <p>
        These patterns come from what people searched for, but the best ideas come from you. If there is a tool you keep
        looking for and cannot find, or one of ours that could work better, <Link to="/contact">send us a message</Link>
        . We read every one.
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
