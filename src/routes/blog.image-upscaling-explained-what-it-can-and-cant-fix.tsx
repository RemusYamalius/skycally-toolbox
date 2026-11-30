import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BlogPostLayout } from "@/components/blog-post-layout";
import { getBlogPostBySlug } from "@/lib/blog";
import { buildPageMeta } from "@/lib/seo";
import { BlogSources } from "@/components/blog-sources";

const post = getBlogPostBySlug("image-upscaling-explained-what-it-can-and-cant-fix")!;

export const Route = createFileRoute("/blog/image-upscaling-explained-what-it-can-and-cant-fix")({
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
            dateModified: post.date,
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
        Enlarging a picture sounds simple, but every enlarged pixel has to come from somewhere. A photo that is 1,000
        pixels wide has only 1,000 columns of real information. Make it 2,000 pixels wide and half of the columns are
        new, and something has to decide what goes in them. How that decision is made is the difference between a
        smooth, sharp enlargement and a blurry one. This guide explains what upscaling actually does, how the
        Skycally <Link to="/tools/image-upscaler">Image Upscaler</Link> works, what it can improve, and where you need a
        different kind of tool.
      </p>

      <h2>What upscaling really does</h2>
      <p>
        When you scale an image up, the software creates new pixels between the old ones. The simplest way is to copy
        the nearest pixel, which gives hard, blocky edges. Smoother methods blend the neighbouring pixels, which removes
        the blocks but tends to soften everything. More advanced methods, such as Lanczos resampling, give more weight
        to the pixels that matter most and can keep edges crisper. Newer machine-learning models go a step further and
        generate detail that they predict should be there.
      </p>
      <p>
        The important point is that classic methods can only work with what is already in the photo. They calculate new
        pixels as weighted averages of existing ones. They cannot recover a street sign that was too blurry to read, or
        eyelashes that the camera never captured.
      </p>

      <h2>What the Skycally Image Upscaler does</h2>
      <p>
        We want to be specific, because &ldquo;upscaler&rdquo; is often used to mean an artificial-intelligence tool.
        Ours is not one. It uses Lanczos resampling, followed by a light sharpening pass. Here is the process:
      </p>
      <ol>
        <li>
          <strong>Read the pixels</strong> of your photo inside your browser.
        </li>
        <li>
          <strong>Resample with Lanczos3.</strong> Each new pixel is calculated from a neighbourhood of six by six source
          pixels, weighted by a mathematical curve. The method was devised by Claude Duchon and named after the
          mathematician Cornelius Lanczos. It is widely used for scaling video and images, for example in FFmpeg and
          AviSynth.
        </li>
        <li>
          <strong>Sharpen lightly.</strong> An unsharp mask, with a radius of one pixel and a strength of 0.45, adds back
          some of the edge contrast that enlarging softens.
        </li>
        <li>
          <strong>Save as PNG.</strong> The result is lossless, so it does not add further compression damage. You can
          compare it with the original using the before-and-after slider.
        </li>
      </ol>
      <p>
        You can choose 2&times; or 4&times;. Files up to 10 MB are accepted. Everything happens in your browser, so
        your image is not uploaded to a server.
      </p>

      <h2>What it can improve</h2>
      <ul>
        <li>
          <strong>Moderate enlargements.</strong> Going from a 1,000-pixel image to 2,000 pixels usually looks clearly
          better than simply stretching the photo in a document or on a web page.
        </li>
        <li>
          <strong>Text, logos and line art.</strong> High-contrast edges stay clean, and the sharpening pass helps them
          stand out.
        </li>
        <li>
          <strong>Images that are already sharp.</strong> A good photo that is simply too small for its purpose is the
          best case.
        </li>
        <li>
          <strong>Preparing images for print.</strong> A rough guide is to multiply the print size in inches by the
          resolution you need. At 300 pixels per inch, a 6 by 4 inch print needs about 1,800 by 1,200 pixels.
        </li>
      </ul>

      <h2>What it cannot fix</h2>
      <ul>
        <li>
          <strong>Blur from the camera.</strong> If the photo is out of focus or shaken, the enlargement is a bigger
          blurry photo.
        </li>
        <li>
          <strong>Heavy compression damage.</strong> The blocks and noise in a badly compressed JPEG are enlarged along
          with everything else, and sharpening can make them more visible.
        </li>
        <li>
          <strong>Tiny images.</strong> A 50-pixel icon does not contain enough information to become a detailed
          picture, however it is enlarged. It will still look pixelated.
        </li>
        <li>
          <strong>Missing detail.</strong> No classic method can recreate fine texture, faces or text that were never
          captured.
        </li>
      </ul>
      <p>
        One known side effect of Lanczos resampling is ringing: faint light and dark halos can appear along very strong
        edges. The sharpening pass can make them slightly more noticeable. If you see them, use the slider to compare
        with the original and decide whether the result is better overall.
      </p>

      <h2>2&times; or 4&times;?</h2>
      <p>
        Use 2&times; for most work. It doubles the width and the height, which means four times as many pixels, and it is
        usually the largest step that still looks natural. Use 4&times; only when you really need the extra size and your
        source is clean, because it multiplies the pixel count by sixteen. A 1,000 by 1,000 image becomes 4,000 by
        4,000, which is 16 million pixels. That is heavy for a browser, and very large images may fail with a message
        suggesting a smaller file. If that happens, try 2&times;, or crop the image first.
      </p>
      <p>
        Speed depends on the size and on your device. As a guide, a 1,000 by 1,000 image at 2&times; takes a few seconds,
        and larger files or 4&times; can take 15 to 30 seconds.
      </p>

      <h2>A checklist before you upscale</h2>
      <ol>
        <li>
          <strong>Use the original file</strong>, not a screenshot or a copy that was sent through a messaging app. Those
          are often already shrunk and compressed. If you are unsure which file type to start from, our guide to{" "}
          <Link to="/blog/png-vs-jpeg-vs-webp">PNG, JPEG and WebP</Link> can help.
        </li>
        <li>
          <strong>Crop first.</strong> Do not waste time upscaling parts of the picture you will remove.
        </li>
        <li>
          <strong>Decide the final size.</strong> Work out the pixels you need before choosing 2&times; or 4&times;.
        </li>
        <li>
          <strong>Compare before you save.</strong> Drag the slider across the picture, looking at edges, text and
          faces.
        </li>
      </ol>

      <h2>When you need an AI upscaler instead</h2>
      <p>
        Machine-learning upscalers are trained on very large sets of images so that they can generate plausible detail.
        Real-ESRGAN, described in a 2021 paper by Xintao Wang and colleagues, is one well-known example. It is trained
        with synthetic data designed to imitate the kinds of damage real photos suffer, and its authors report better
        visual results than earlier methods on real-world images. Consider one when your source is tiny or an old photo
        is badly degraded.
      </p>
      <p>
        There is a trade-off, and it matters. The detail an AI model adds is a prediction, not a recovery. The result
        looks convincing, but it may differ from what was really there. For a family photo that is acceptable. For a
        document, a piece of evidence, an ID photo or a medical image, a faithful and predictable enlargement is the
        safer choice, which is what a classic method gives you.
      </p>

      <h2>Tell us what is missing</h2>
      <p>
        If you have an image the upscaler handles badly, or a feature you would like, please{" "}
        <Link to="/contact">send us a message</Link>. If you want to do something with the enlarged picture, the{" "}
        <Link to="/tools/image-animator">Image Animator</Link> can turn it into a short clip.
      </p>
      <div className="mt-6">
        <Link
          to="/tools/image-upscaler"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold !text-primary-foreground !no-underline transition hover:opacity-90"
        >
          Open the Image Upscaler <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <BlogSources
        verified="November 2026"
        note="The Skycally Image Upscaler uses Lanczos resampling and a sharpening pass. It does not use a machine-learning model."
        items={[
          {
            label: "Wikipedia — Lanczos resampling",
            href: "https://en.wikipedia.org/wiki/Lanczos_resampling",
          },
          {
            label: "Wang et al. (2021) — Real-ESRGAN: Training real-world blind super-resolution with pure synthetic data (arXiv)",
            href: "https://arxiv.org/abs/2107.10833",
          },
        ]}
      />
    </BlogPostLayout>
  );
}
