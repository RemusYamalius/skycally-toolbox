import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BlogPostLayout } from "@/components/blog-post-layout";
import { getBlogPostBySlug } from "@/lib/blog";
import { buildPageMeta } from "@/lib/seo";
import { BlogSources } from "@/components/blog-sources";

const post = getBlogPostBySlug("photo-to-sketch-how-the-effect-works")!;

export const Route = createFileRoute("/blog/photo-to-sketch-how-the-effect-works")({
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
        A pencil sketch of a photograph looks like it must need an artist or an advanced AI. In fact, the classic
        pencil-sketch effect is a short recipe of simple image operations that has been used in photo editors for years.
        The Skycally <Link to="/tools/image-to-sketch">Image to Sketch</Link> tool applies that recipe in your browser.
        This guide explains how the three styles work, which photos give the best results, how to prepare an image, and
        what to expect from the final file.
      </p>

      <h2>What the tool is, and what it is not</h2>
      <p>
        The tool does not draw anything and it does not use artificial intelligence. It processes the pixels of your
        photo with a few mathematical steps, and the output looks like a drawing. That has useful consequences: the
        result is predictable, it is quick, your photo never leaves your device, and the same photo always produces the
        same sketch. It also means the tool cannot add artistic judgement. It cannot decide to simplify a busy
        background or emphasise a face. It treats every pixel by the same rules.
      </p>

      <h2>The three styles</h2>
      <h3>Pencil</h3>
      <p>
        The pencil style is a well-known technique, and it works in four steps:
      </p>
      <ol>
        <li>Convert the photo to greyscale.</li>
        <li>Make an inverted copy, so that dark areas become light and light areas become dark.</li>
        <li>Blur the inverted copy.</li>
        <li>
          Blend the blurred copy with the greyscale image using a mode called colour dodge, which divides one layer by
          the inverse of the other.
        </li>
      </ol>
      <p>
        Wikipedia describes colour dodge as a mode that lightens the base layer according to the layer above it. Where
        the photo is smooth, the result is close to white, like blank paper. Where there are edges, where light meets
        dark, the blur does not match the original, and a dark line appears. The result looks like graphite shading
        along the outlines of shapes. The blur radius controls how thick the lines look; the pencil style uses a small
        one for soft, fine lines.
      </p>
      <h3>Charcoal</h3>
      <p>
        Charcoal uses the same recipe with a much larger blur, which makes the lines wider and the shading heavier. The
        tool then darkens the midtones with a curve, so the picture has deeper blacks and more contrast. It suits
        dramatic photographs, strong shadows and bold subjects. It is less flattering on delicate details.
      </p>
      <h3>Edges</h3>
      <p>
        The edges style is different. It uses the Sobel operator, a classic edge-detection method presented by Irwin
        Sobel and Gary Feldman in 1968. For every pixel, it compares the brightness of the eight surrounding pixels using
        two small three-by-three grids, one for horizontal change and one for vertical change, and combines them into a
        single measure of how sharply the brightness changes there. Strong changes, which are edges, become dark lines on
        a white page. The result is a clean outline drawing, closer to line art than to shading.
      </p>

      <h2>Which photos give the best sketches</h2>
      <ul>
        <li>
          <strong>Clear subjects with good contrast.</strong> The effect works on differences in brightness, so a subject
          that stands out from its background produces strong lines.
        </li>
        <li>
          <strong>Portraits taken in side or soft light.</strong> Shadows on the face give the drawing form. Flat
          lighting gives flat drawings.
        </li>
        <li>
          <strong>Architecture and objects.</strong> Buildings, bridges, bicycles and furniture have clear outlines, which
          suits pencil and edges especially well.
        </li>
        <li>
          <strong>Landscapes with defined shapes.</strong> Mountains, trees against the sky and rooftops sketch well.
          Large areas of uniform colour, such as a clear sky, stay blank, as they would on paper.
        </li>
      </ul>
      <p>The worst results come from busy, low-contrast or very noisy photos, where the effect turns texture into scribble.</p>

      <h2>Preparing your photo</h2>
      <ol>
        <li>
          <strong>Reduce very large photos first.</strong> The blur step does more work as an image gets bigger, and the
          charcoal style does more than pencil, so a full-size photo straight from a modern phone camera can take a long
          time or make the tab unresponsive. Resizing to a smaller size before you start is the simplest way to keep it
          quick.
        </li>
        <li>
          <strong>Crop to the subject.</strong> Remove the empty parts so that the drawing focuses on what matters.
        </li>
        <li>
          <strong>Improve the contrast if the photo is flat.</strong> A little extra contrast gives the sketch more
          definition.
        </li>
        <li>
          <strong>Start with a sharp original.</strong> Blur in the photo becomes soft, indistinct lines.
        </li>
      </ol>

      <h2>Using the tool</h2>
      <ol>
        <li>Drop a photo onto the page or click to choose one. PNG, JPG and WebP are supported.</li>
        <li>Choose Pencil, Charcoal or Edges.</li>
        <li>Press Convert to Sketch.</li>
        <li>Compare the original and the sketch side by side, then download the result as a PNG.</li>
      </ol>
      <p>
        There is no intensity slider, so to get a different look, try another style or change the photo itself. The
        sketch has the same pixel size as the original and is greyscale. If you want the result in colour, or want to
        add a tint, do that afterwards in a photo editor.
      </p>

      <h2>Ideas for using your sketch</h2>
      <ul>
        <li>A drawing-style profile picture or a card made from a favourite photograph.</li>
        <li>A line-art outline to trace over, or to colour in by hand or on a tablet.</li>
        <li>A study of light and shadow for art students, who can compare the sketch with the original.</li>
        <li>
          A starting point for a short animation. Turn the finished sketch into a slow zoom with the{" "}
          <Link to="/tools/image-animator">Image Animator</Link>.
        </li>
      </ul>

      <h2>Sketch effect versus a hand drawing</h2>
      <p>
        The effect imitates the look of pencil and charcoal; it does not reproduce how an artist works. A person
        simplifies, exaggerates and leaves things out. The tool captures everything the photo contains. It is a quick
        and attractive filter, not a replacement for drawing.
      </p>

      <h2>Tell us what is missing</h2>
      <p>
        If you want another style, an intensity control, or have a photo that gives a strange result, please{" "}
        <Link to="/contact">send us a message</Link>. If your photo is small and you want a larger sketch, enlarge it
        first with the <Link to="/tools/image-upscaler">Image Upscaler</Link>.
      </p>
      <div className="mt-6">
        <Link
          to="/tools/image-to-sketch"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold !text-primary-foreground !no-underline transition hover:opacity-90"
        >
          Open Image to Sketch <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <BlogSources
        verified="November 2026"
        note="Image to Sketch applies mathematical image filters. It does not use artificial intelligence and does not draw like an artist."
        items={[
          {
            label: "Wikipedia — Blend modes (colour dodge)",
            href: "https://en.wikipedia.org/wiki/Blend_modes",
          },
          {
            label: "Wikipedia — Sobel operator",
            href: "https://en.wikipedia.org/wiki/Sobel_operator",
          },
        ]}
      />
    </BlogPostLayout>
  );
}
