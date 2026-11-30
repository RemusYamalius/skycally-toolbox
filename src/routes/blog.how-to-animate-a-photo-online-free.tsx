import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BlogPostLayout } from "@/components/blog-post-layout";
import { getBlogPostBySlug } from "@/lib/blog";
import { buildPageMeta } from "@/lib/seo";
import { BlogSources } from "@/components/blog-sources";

const post = getBlogPostBySlug("how-to-animate-a-photo-online-free")!;

export const Route = createFileRoute("/blog/how-to-animate-a-photo-online-free")({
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
        The <Link to="/tools/image-animator">Image Animator</Link> turns a still photo into a short video or GIF by
        moving a virtual camera across it: a slow zoom, a sweep from side to side, a gentle drift. It is worth being
        clear about what that means from the start. This is not an artificial-intelligence tool that makes people blink,
        smile or walk. It uses the pan-and-zoom technique that documentary makers have relied on for decades, and it
        does it quickly, in your browser, with no account. This guide explains how it works, which of the eight effects
        suits which kind of photo, how to choose the settings, and what the tool cannot do.
      </p>

      <h2>What &ldquo;animating a photo&rdquo; means here</h2>
      <p>
        The tool never changes what is inside your picture. It keeps a frame, like a camera viewfinder, and moves that
        frame across the photo while it draws every frame of the clip onto a canvas in your browser. The browser then
        records those frames as a video, or the tool assembles them into a GIF. Your photo is not uploaded anywhere. The
        one thing that does load from the internet is a small open-source GIF encoder script, which the browser fetches
        from a public code library the first time you export a GIF. That script never receives your image.
      </p>
      <p>
        Because the tool only crops and enlarges parts of your photo, the result can only be as sharp as the photo you
        start with. A high-resolution original gives a crisp clip, and a small, blurry image looks soft once the camera
        moves in on it. It also means the tool cannot make a subject move inside the picture. If you want a person in
        the photo to turn their head, you need a different kind of software; this one moves the camera, not the people.
      </p>

      <h2>Where the effect comes from</h2>
      <p>
        Editors call this the Ken Burns effect, after the American documentary filmmaker who used it so heavily that his
        name became attached to it. He did not invent it. Wikipedia&rsquo;s history of the technique points to earlier
        examples, including the 1957 National Film Board of Canada film <em>City of Gold</em>, which panned and zoomed
        across archival photographs of the Klondike Gold Rush, and NBC&rsquo;s 1959 programme <em>Meet Mr. Lincoln</em>,
        which brought period photographs to life in a similar way. By the early 1960s the trade was calling the
        technique &ldquo;stills in motion.&rdquo; Many people first met the name through Apple&rsquo;s iMovie, which uses
        it for its own pan-and-zoom feature. The idea behind all of these is the same: when a still image moves, the
        viewer looks at it for longer and notices more.
      </p>

      <h2>The eight effects and when to use each</h2>
      <ul>
        <li>
          <strong>Ken Burns:</strong> a slow zoom of about 15 percent with a slight drift to one side. The all-round
          choice for portraits, family photos, historic pictures and any scene with one clear point of interest.
        </li>
        <li>
          <strong>Zoom In:</strong> a steady push of about 20 percent toward the centre of the frame. Best when your
          subject is in the middle, such as a face, a monument or a product.
        </li>
        <li>
          <strong>Zoom Out:</strong> starts about 20 percent closer and pulls back until the whole photo is visible.
          Good for a reveal, such as a landscape or a group photo where the full scene is the surprise.
        </li>
        <li>
          <strong>Pan Left and Pan Right:</strong> the camera slides across the photo from one side to the other. These
          suit wide pictures such as skylines, beaches, long tables and group shots.
        </li>
        <li>
          <strong>Pan Up and Pan Down:</strong> the camera tilts along the photo. These suit tall subjects such as
          buildings, trees, waterfalls and full-length portraits. Pan Up starts at the bottom of the frame and ends at
          the top.
        </li>
        <li>
          <strong>Parallax:</strong> a small, looping motion that zooms in and out by a few percent while drifting
          slightly. Despite the name, it does not separate foreground from background, so it is not true depth
          parallax. It is a gentle &ldquo;breathing&rdquo; movement, and it is the one effect that ends exactly where it
          began, which makes it the best choice for a clip that repeats.
        </li>
      </ul>
      <p>
        The pans and zooms work by showing only part of your photo. At their closest point they show roughly 83 to 87
        percent of it. That means a face or an important detail very close to the edge can be cropped for part of the
        clip. Before you render, look at where your subject sits and pick the direction that moves toward it, not away
        from it.
      </p>

      <h2>Choosing your settings</h2>
      <ul>
        <li>
          <strong>Duration (3, 5, 8 or 10 seconds):</strong> the camera travels the same distance whatever you choose,
          so a shorter clip means faster movement. Five seconds suits most photos; ten seconds gives a slow, calm
          effect.
        </li>
        <li>
          <strong>Resolution (480p, 720p, 1080p):</strong> this sets the height of the video. The width follows the
          shape of your photo, so a portrait photo gives a portrait video and a landscape photo gives a landscape one.
          Higher resolutions give larger files and can take longer to render on a slower device.
        </li>
        <li>
          <strong>Frame rate (24 or 30):</strong> 24 frames per second has a more cinematic feel and 30 looks smoother.
          For slow movement the difference is small.
        </li>
        <li>
          <strong>Easing:</strong> Ease In-Out starts and ends gently, like a real camera operator. Linear keeps a
          constant speed from start to finish.
        </li>
        <li>
          <strong>Loop:</strong> for GIFs, this decides whether the animation repeats forever.
        </li>
      </ul>

      <h2>MP4 or GIF?</h2>
      <p>
        Choose MP4 when the clip is for social media, a presentation or a messaging app. It keeps more colour and is
        usually the better-looking option. A GIF is useful where video is not accepted, but it has real limits: each
        frame can use at most 256 colours, which can make smooth skies and gradients look blotchy, and the lossless
        compression does little to keep file sizes down. Our GIF export records 15 frames per second and stops at 150
        frames. One more detail: the video format depends on what your browser can record. Where MP4 recording is not
        supported, the tool saves a WebM file instead, and the file extension tells you which one you got.
      </p>

      <h2>Getting the best result</h2>
      <ol>
        <li>
          <strong>Start with the largest version of the photo you have.</strong> The tool accepts PNG, JPG and WebP
          files up to 20 MB.
        </li>
        <li>
          <strong>Crop first if the subject is small.</strong> A zoom works best when the subject already fills a good
          part of the frame.
        </li>
        <li>
          <strong>Match the effect to the shape.</strong> Wide photo, pan sideways. Tall photo, pan up or down. Portrait
          or single object, zoom in or Ken Burns.
        </li>
        <li>
          <strong>Preview, then render.</strong> The page shows a live preview of the movement before you commit to the
          full render.
        </li>
        <li>
          <strong>Keep it short.</strong> Three to five seconds is enough for most uses. Slow movement over many seconds
          is for slideshows and memorial videos.
        </li>
      </ol>

      <h2>What the tool does not do</h2>
      <ul>
        <li>It does not animate the content of the photo, so nobody in the picture will move.</li>
        <li>It does not add sound or music. Add those in a video editor if you need them.</li>
        <li>It does not enhance a low-quality photo. If your image is small, an upscaler can help before you animate.</li>
        <li>
          It does not render a video clip faster than real time, because the browser records the frames as they are
          drawn. A ten-second MP4 takes at least ten seconds to produce.
        </li>
      </ul>
      <p>
        If you want more from your photos, our guide to{" "}
        <Link to="/blog/png-vs-jpeg-vs-webp">PNG, JPEG and WebP</Link> explains which file format to start from, and
        the <Link to="/tools/image-upscaler">Image Upscaler</Link> can enlarge a small image before you animate it.
      </p>

      <h2>Tell us what is missing</h2>
      <p>
        If an effect you expected is not here, or a clip does not come out the way you wanted, please{" "}
        <Link to="/contact">send us a message</Link>. We read every one.
      </p>
      <div className="mt-6">
        <Link
          to="/tools/image-animator"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold !text-primary-foreground !no-underline transition hover:opacity-90"
        >
          Open the Image Animator <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <BlogSources
        verified="November 2026"
        note="The Image Animator moves a virtual camera across your photo. It does not use generative AI and does not animate the content of the picture."
        items={[
          {
            label: "Wikipedia — Ken Burns effect",
            href: "https://en.wikipedia.org/wiki/Ken_Burns_effect",
          },
          {
            label: "MDN Web Docs — MediaStream Recording API",
            href: "https://developer.mozilla.org/en-US/docs/Web/API/MediaStream_Recording_API",
          },
          {
            label: "web.dev — Image formats: GIF",
            href: "https://web.dev/learn/images/gif",
          },
        ]}
      />
    </BlogPostLayout>
  );
}
