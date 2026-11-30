import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BlogPostLayout } from "@/components/blog-post-layout";
import { getBlogPostBySlug } from "@/lib/blog";
import { buildPageMeta } from "@/lib/seo";
import { BlogSources } from "@/components/blog-sources";

const post = getBlogPostBySlug("how-hand-gesture-recognition-works-in-your-browser")!;

export const Route = createFileRoute("/blog/how-hand-gesture-recognition-works-in-your-browser")({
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
        Hold up a peace sign in front of your webcam and the page names it a moment later. It feels like magic, but it
        is a straightforward idea that is easy to explain, and understanding it also tells you how to get better
        results. The Skycally{" "}
        <Link to="/tools/hand-gesture">Hand Gesture Recognition</Link> tool runs in your browser, uses your camera, and
        does not upload your video. This guide explains how it works in two steps, what the on-screen numbers mean, how
        to hold your hand so it is recognised, and what stays on your device.
      </p>

      <h2>Step one: finding the hand</h2>
      <p>
        The heavy lifting is done by MediaPipe Hands, an open-source hand-tracking system from Google. Google&rsquo;s
        research team describes it as two machine-learning models working together. The first, a palm detector, scans
        the camera image and returns a box around each hand. The second, a hand landmark model, looks only at that
        cropped region and predicts 21 three-dimensional points on the hand: the wrist, the knuckles and the joints and
        tips of all five fingers. The result is a kind of digital skeleton that follows your hand from frame to frame.
        You can see that skeleton drawn over your camera image, in a different colour for each hand. The tool tracks up
        to two hands at once.
      </p>

      <h2>Step two: turning the skeleton into a gesture</h2>
      <p>
        MediaPipe gives you points, not words. Something else has to decide that a particular arrangement of points
        means &ldquo;thumbs up.&rdquo; Google&rsquo;s own description of this stage is a simple rule-based recogniser
        that works out whether each finger is bent or straight and then maps those finger states to a list of
        predefined gestures, such as thumb up, closed fist, OK and rock. Skycally follows the same approach with its own
        rules:
      </p>
      <ul>
        <li>
          A finger counts as <strong>up</strong> when its tip is higher in the image than the middle joint of the same
          finger.
        </li>
        <li>
          The thumb is judged by sideways position, and the tool takes into account whether it is a left or right hand.
        </li>
        <li>
          The tool then compares the pattern of raised and lowered fingers with its list. Index and middle finger up with
          the others down is Peace. Only the index finger up is Pointing. Index and little finger up is Rock On. All
          fingers down is a Fist. All four fingers up is an Open Hand. A thumb up with every other finger down is Thumbs
          Up.
        </li>
        <li>
          If a hand is detected but no rule fits, the tool shows &ldquo;Hand Detected.&rdquo;
        </li>
      </ul>
      <p>
        The gestures you can expect it to recognise are Open Hand, Fist, Thumbs Up, Thumbs Down, Pointing, Peace, Rock
        On, Call Me, OK, Three fingers and Pinky. The OK gesture is recognised when the index finger is curled and the
        other three fingers are up. It does not check whether your thumb and index finger actually touch.
      </p>

      <h2>What the numbers on screen mean</h2>
      <p>
        Next to each gesture you will see a percentage. It is worth understanding what it is. It is a fixed value that
        belongs to the rule that matched, and it is not a measurement of how certain the model is about your particular
        hand. Think of it as a label on the gesture rather than a probability. The tool also keeps a short history of
        your last eight different gestures, so you can see the order in which they were recognised.
      </p>
      <p>
        There is one real detection threshold behind the scenes: the tool only reports a hand when MediaPipe is at least
        75 percent confident that a hand is present. If your hand flickers in and out, that is why. Better light or a
        clearer view usually helps.
      </p>

      <h2>How to hold your hand for better results</h2>
      <ol>
        <li>
          <strong>Keep your fingers pointing up.</strong> Because the rules compare heights in the picture, a hand that
          is turned sideways or upside down can be misread.
        </li>
        <li>
          <strong>Face your palm toward the camera</strong> for most gestures, and show the back of your fist for Thumbs
          Up and Thumbs Down in the way that feels natural.
        </li>
        <li>
          <strong>Use even light.</strong> A window or lamp in front of you is better than one behind you, which turns
          your hand into a silhouette.
        </li>
        <li>
          <strong>Choose a plain background</strong> where you can. Busy backgrounds with skin-coloured objects make
          detection harder.
        </li>
        <li>
          <strong>Keep the whole hand in the frame</strong> and at a comfortable distance, roughly an arm&rsquo;s length
          or a little closer.
        </li>
        <li>
          <strong>Use one hand for gestures.</strong> Two hands can be tracked, but the gesture name is based on the
          first hand the system detects.
        </li>
        <li>
          <strong>Hold the pose for a second.</strong> Move between gestures deliberately so that each one is clearly
          formed.
        </li>
      </ol>

      <h2>Using the tool</h2>
      <ol>
        <li>Open the page and wait for the hand-tracking model to finish loading.</li>
        <li>
          Allow camera access when your browser asks. On a phone, the tool asks for the front camera.
        </li>
        <li>Hold a hand in view and watch the skeleton and the gesture name.</li>
        <li>
          Use the mirror button to switch between a mirrored view, which feels natural like a mirror, and the normal
          camera view.
        </li>
        <li>Save a screenshot of a gesture, or clear the history to start again.</li>
      </ol>

      <h2>What stays on your device</h2>
      <p>
        Your camera image is processed inside your browser, and the tool does not send your video to our servers. The
        hand-tracking code and model files are downloaded from a public code library when the page loads, so you need an
        internet connection to start it, but nothing about your video travels with that request. Your browser decides
        who may use the camera, and you can switch that permission off at any time in the site settings of your browser.
        When you close the page, the camera stops.
      </p>

      <h2>What this tool is not</h2>
      <ul>
        <li>
          It is not a sign-language translator. Real sign languages use movement, facial expression and many hand
          shapes that this simple rule set does not model.
        </li>
        <li>It does not identify who you are. It tracks hand shapes, not faces or identities.</li>
        <li>
          It is a demonstration, not a control system. It names gestures and does not trigger actions on your computer.
        </li>
        <li>
          It is not perfectly accurate. Lighting, angle and the shape of your hand all affect the result, and some people
          form familiar gestures differently.
        </li>
      </ul>

      <h2>Things to try</h2>
      <ul>
        <li>Make each gesture slowly and watch how the skeleton changes. Notice which fingers the tool treats as up.</li>
        <li>Turn your hand sideways while showing Peace and see when it stops being recognised.</li>
        <li>Try left and right hands and compare the results.</li>
        <li>
          If you are curious about how a machine recognises objects rather than hands, try our{" "}
          <Link to="/tools/object-detection">Object Detection</Link> tool.
        </li>
      </ul>

      <h2>Tell us what is missing</h2>
      <p>
        If a gesture you expected is not recognised, or you have an idea for one we should add, please{" "}
        <Link to="/contact">send us a message</Link>.
      </p>
      <div className="mt-6">
        <Link
          to="/tools/hand-gesture"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold !text-primary-foreground !no-underline transition hover:opacity-90"
        >
          Open Hand Gesture Recognition <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <BlogSources
        verified="November 2026"
        note="Gesture names come from simple rules applied to hand landmarks. The tool is a demonstration and is not a sign-language translator or a control system."
        items={[
          {
            label: "Google Research — On-device, real-time hand tracking with MediaPipe",
            href: "https://research.google/blog/on-device-real-time-hand-tracking-with-mediapipe/",
          },
          {
            label: "Zhang et al. (2020) — MediaPipe Hands: On-device real-time hand tracking (arXiv)",
            href: "https://arxiv.org/abs/2006.10214",
          },
        ]}
      />
    </BlogPostLayout>
  );
}
