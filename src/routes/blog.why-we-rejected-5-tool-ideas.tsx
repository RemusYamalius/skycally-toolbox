import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BlogPostLayout } from "@/components/blog-post-layout";
import { getBlogPostBySlug } from "@/lib/blog";
import { buildPageMeta } from "@/lib/seo";

const post = getBlogPostBySlug("why-we-rejected-5-tool-ideas")!;

export const Route = createFileRoute("/blog/why-we-rejected-5-tool-ideas")({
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
        Free online tools are convenient: you need to compress a photo, merge two PDFs or shorten a link, and a search
        result promises to do it in seconds. But "free" does not always mean "costs nothing". Sometimes the price is
        your file, your email address, or a result you cannot actually use. The good news is that risky tools tend to
        give themselves away. Here are seven red flags to look for, and a one-minute test you can run on any tool before
        you trust it with something that matters.
      </p>

      <h2>1. Your file is uploaded just to be processed</h2>
      <p>
        Many tools send your file to a remote server, process it there, and send the result back. For a holiday photo
        that may not matter. For a contract, an ID scan, a payslip or a medical letter, it matters a lot: you no longer
        control where the copy lives or how long it stays there. The tell-tale signs are an "Uploading…" progress bar, a
        delay that grows with the size of your file, and a tool that stops working when your connection drops. Many jobs
        — compressing images, merging or splitting PDFs, formatting text — can be done entirely inside your browser, so
        a tool that uploads for those tasks is choosing to.
      </p>

      <h2>2. An account wall appears after you have done the work</h2>
      <p>
        A tool that asks you to sign up <em>before</em> you start is at least honest about it. The red flag is the tool
        that lets you upload, adjust and process your file, then asks for an email address or a payment before you can
        download the result. By that point you have already invested your time, and the sign-up form feels like the only
        way out. Check whether the download is available without an account before you spend effort on a tool.
      </p>

      <h2>3. The output is quietly degraded or watermarked</h2>
      <p>
        Some free tools add a logo across your document, lower the resolution of your image, or cut a video after a few
        seconds, and only tell you once the work is finished. If a tool does not state its limits on the page where you
        start, treat the first result as a test and look at it closely — zoom in, check every page, play the whole file
        — before you rely on it.
      </p>

      <h2>4. The limits are hidden until you hit them</h2>
      <p>
        A daily cap, a maximum file size or a page count limit is fair if it is written next to the upload button. It
        becomes a red flag when the limit only surfaces halfway through, especially when the next step is an upgrade
        prompt. Honest tools say what the limits are up front, or have none.
      </p>

      <h2>5. Ads that look like buttons</h2>
      <p>
        On some tool pages, large green "Download" or "Start" buttons are actually advertisements that lead somewhere
        else, sometimes to an installer you did not ask for. Before you click, hover over the button and read the
        address that appears in the corner of the browser. If it points to a domain that has nothing to do with the page
        you are on, do not click it. A real download button for a file produced by the tool usually appears only after
        the tool finishes its work and is clearly part of the result area.
      </p>

      <h2>6. Permissions the tool has no reason to ask for</h2>
      <p>
        A PDF merger does not need your location. A password generator does not need notifications. A QR code generator
        does not need your camera. If a page asks for access that has nothing to do with its purpose, say no. There are
        legitimate exceptions — a document scanner or a QR reader needs the camera, and a weather checker can use your
        location — but the permission should always match the job.
      </p>

      <h2>7. No clear information about who runs it or what happens to your data</h2>
      <p>
        Look for a privacy policy, a contact address and an about page. Then read the privacy policy against what the
        tool does. A page that claims "100% secure" and "private" with no explanation, or a policy that says nothing
        about uploaded files while the tool plainly uploads them, deserves caution. The words matter less than the
        specifics: which tools process files on your device, which send data to a server, and to whom.
      </p>

      <h2>A one-minute test: does the tool really work on your device?</h2>
      <p>You do not have to take anyone's word for it. Try this with any tool, including ours:</p>
      <ol>
        <li>
          <strong>Load the page fully</strong> and run the tool once with a harmless sample file, so the page has
          downloaded everything it needs.
        </li>
        <li>
          <strong>Turn on airplane mode</strong> (or disconnect from Wi-Fi), then run the tool again with the same or
          another sample file.
        </li>
        <li>
          <strong>If it still works</strong>, the processing is happening on your device. If it fails with a network
          error, the tool depends on a server.
        </li>
      </ol>
      <p>
        For a closer look, open your browser's developer tools (usually the F12 key), go to the Network tab, clear the
        list and run the tool. A large upload request roughly the size of your file is a clear sign that the file left
        your device. Keep in mind that a few tools legitimately need a server — AI writing and image tools, for example,
        send your text or prompt to an AI provider — and that is fine when the page says so plainly.
      </p>

      <h2>How we handle this on Skycally</h2>
      <p>
        Most Skycally tools run in your browser, so your files stay on your device. A few do not, and our{" "}
        <Link to="/privacy">privacy policy</Link> lists them: the AI tools send your text or prompt to an AI provider,
        the invoice generator sends the invoice through our server only when you choose to email it, and the link
        shortener stores the link you create so it can redirect. You can run the offline test above on, for example, the{" "}
        <Link to="/tools/image-compressor">Image Compressor</Link> or the{" "}
        <Link to="/tools/password-generator">Password Generator</Link>, which both work entirely on your device. If you
        spot a tool on our site whose behavior does not match what its page says, please{" "}
        <Link to="/contact">tell us</Link>.
      </p>

      <h2>If you have already used a tool you now doubt</h2>
      <p>
        Do not panic, but be sensible. If you uploaded a document with sensitive information, avoid sharing more from
        the same site and look for a delete or contact option. If you entered a password, change it everywhere you have
        used it. If you gave a payment card for a "free trial", check your statement and cancel it. And for the next
        sensitive file, pick a tool that works on your device and run the one-minute test first.
      </p>

      <div className="mt-6">
        <Link
          to="/tools/image-compressor"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold !text-primary-foreground !no-underline transition hover:opacity-90"
        >
          Try the Image Compressor <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </BlogPostLayout>
  );
}
