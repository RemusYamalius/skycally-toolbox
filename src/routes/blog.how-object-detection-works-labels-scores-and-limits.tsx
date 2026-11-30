import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BlogPostLayout } from "@/components/blog-post-layout";
import { getBlogPostBySlug } from "@/lib/blog";
import { buildPageMeta } from "@/lib/seo";
import { BlogSources } from "@/components/blog-sources";

const post = getBlogPostBySlug("how-object-detection-works-labels-scores-and-limits")!;

export const Route = createFileRoute("/blog/how-object-detection-works-labels-scores-and-limits")({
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
        Give a computer a photo of a kitchen and it can tell you there is a bottle, two cups, a laptop and a person, and
        draw a box around each one. This is called object detection. The Skycally{" "}
        <Link to="/tools/object-detection">Object Detection</Link> tool lets you try it on your own photos or your live
        camera, with no account, and with the processing done in your browser. This guide explains what the tool does,
        how to read the boxes and the percentages, which objects it knows, where it makes mistakes, and what it should
        not be used for.
      </p>

      <h2>Detection, classification and what the tool shows</h2>
      <p>
        Image classification gives one label for a whole picture, such as &ldquo;beach.&rdquo; Object detection goes
        further. It finds each object it recognises, says what it is, and says where it is by drawing a rectangle called
        a bounding box. A single image can contain many detections. For every one, the tool shows the class name, a
        confidence percentage, and a coloured box. A sidebar lists everything it found, with a small bar for each score.
      </p>

      <h2>The model behind it</h2>
      <p>
        The tool uses COCO-SSD, a ready-made model released with TensorFlow.js, Google&rsquo;s machine-learning library
        for the browser. The name has two parts. COCO is the dataset it learned from: &ldquo;Microsoft COCO: Common
        Objects in Context,&rdquo; described in a 2014 research paper by Tsung-Yi Lin and colleagues, with around 328,000
        images and 2.5 million labelled objects. SSD stands for Single Shot Detector, a design that finds and labels
        objects in one pass over the image, which is why it is fast enough to run on a laptop or phone.
      </p>
      <p>
        The package that the tool relies on offers several versions of the model. According to its documentation, the
        default version is the smallest and fastest, and another version has the highest accuracy. Skycally uses the
        default, so you are getting speed first. That is a good choice for a live camera, and it explains why the tool
        can miss objects that a larger model would find.
      </p>

      <h2>The 80 things it can recognise</h2>
      <p>
        The model detects 80 classes of everyday objects. The original dataset paper describes 91 object types, and
        detection models are commonly trained on 80 of them. In groups, the classes are:
      </p>
      <ul>
        <li>
          <strong>People:</strong> person.
        </li>
        <li>
          <strong>Vehicles:</strong> bicycle, car, motorcycle, airplane, bus, train, truck, boat.
        </li>
        <li>
          <strong>Street objects:</strong> traffic light, fire hydrant, stop sign, parking meter, bench.
        </li>
        <li>
          <strong>Animals:</strong> bird, cat, dog, horse, sheep, cow, elephant, bear, zebra, giraffe.
        </li>
        <li>
          <strong>Bags and accessories:</strong> backpack, umbrella, handbag, tie, suitcase.
        </li>
        <li>
          <strong>Sports:</strong> frisbee, skis, snowboard, sports ball, kite, baseball bat, baseball glove,
          skateboard, surfboard, tennis racket.
        </li>
        <li>
          <strong>Kitchen:</strong> bottle, wine glass, cup, fork, knife, spoon, bowl.
        </li>
        <li>
          <strong>Food:</strong> banana, apple, sandwich, orange, broccoli, carrot, hot dog, pizza, donut, cake.
        </li>
        <li>
          <strong>Furniture:</strong> chair, couch, potted plant, bed, dining table, toilet.
        </li>
        <li>
          <strong>Electronics:</strong> tv, laptop, mouse, remote, keyboard, cell phone.
        </li>
        <li>
          <strong>Appliances:</strong> microwave, oven, toaster, sink, refrigerator.
        </li>
        <li>
          <strong>Other indoor items:</strong> book, clock, vase, scissors, teddy bear, hair drier, toothbrush.
        </li>
      </ul>
      <p>
        These are the model&rsquo;s own names, so you will see &ldquo;couch&rdquo; rather than &ldquo;sofa&rdquo; and
        &ldquo;cell phone&rdquo; rather than &ldquo;smartphone.&rdquo; Anything that is not on the list, such as a
        guitar, a pair of shoes or a particular brand of car, simply is not recognised, even if it is in plain view.
      </p>

      <h2>How to read the results</h2>
      <ul>
        <li>
          <strong>The percentage is the model&rsquo;s confidence, not a guarantee.</strong> A box labelled &ldquo;dog
          91%&rdquo; means the model is quite sure, and it can still be wrong. A high score on a wrong label happens,
          especially with unusual objects and strange angles.
        </li>
        <li>
          <strong>Low scores are hidden.</strong> The model&rsquo;s default is to return only detections with a score of
          at least 50 percent. If an object you expected is missing, it may have been seen with a lower score and
          dropped.
        </li>
        <li>
          <strong>There is a limit of 20 detections.</strong> By default the model returns at most 20 boxes. It is not
          the right tool for counting a large crowd or a pile of small items.
        </li>
        <li>
          <strong>The class is general.</strong> It says &ldquo;dog,&rdquo; not the breed, and &ldquo;person,&rdquo;
          not who. It does not identify people.
        </li>
      </ul>

      <h2>Where object detection goes wrong</h2>
      <ul>
        <li>
          <strong>Small or distant objects.</strong> A cup across a large room may be only a few pixels wide.
        </li>
        <li>
          <strong>Overlap and clutter.</strong> Objects that are partly hidden behind others are harder to find, and
          boxes can merge or be missed.
        </li>
        <li>
          <strong>Poor light and blur.</strong> Dark, grainy or shaken photos give weaker scores.
        </li>
        <li>
          <strong>Look-alikes.</strong> Items that resemble another class can be mislabelled, for example a stool as a
          chair, or a tablet as a cell phone.
        </li>
        <li>
          <strong>Unusual views.</strong> Photos taken from directly above, or objects that are upside down, are less
          common in the training data.
        </li>
      </ul>

      <h2>Tips for better results</h2>
      <ol>
        <li>
          <strong>Use a sharp, well-lit photo</strong> in which the objects are reasonably large.
        </li>
        <li>
          <strong>Move closer</strong> or crop the image so that the objects you care about fill more of the frame.
        </li>
        <li>
          <strong>Separate overlapping items</strong> if you can, or take the picture from another angle.
        </li>
        <li>
          <strong>For the live camera,</strong> move slowly. Fast movement blurs the frame and lowers the scores.
        </li>
      </ol>

      <h2>What it is good for</h2>
      <ul>
        <li>
          <strong>Learning:</strong> a hands-on demonstration of how modern computer vision works, for students and
          teachers.
        </li>
        <li>
          <strong>Curiosity:</strong> seeing what an AI model recognises in your own photos, and where it fails.
        </li>
        <li>
          <strong>Prototyping:</strong> a quick test of whether an idea based on detecting everyday objects could work,
          before you spend time building it.
        </li>
        <li>
          <strong>Small counts:</strong> counting a handful of items in a clear photo, with the 20-box limit in mind.
        </li>
      </ul>
      <p>
        It is not a tool for decisions that matter. Do not rely on it for safety, security, medical or legal purposes,
        or for judging people. It is a small, fast, general-purpose model, and it makes mistakes.
      </p>

      <h2>What happens to your images</h2>
      <p>
        Your images and camera frames are processed in your browser, and the tool does not send them to our servers. The
        TensorFlow.js code and the model files are downloaded from a public code library when the page loads, so you
        need an internet connection to start it, but your photos do not travel with that request. Camera access is
        controlled by your browser, and you can turn the permission off in its site settings.
      </p>
      <p>
        For another example of machine learning running in your browser, see our guide to{" "}
        <Link to="/blog/how-hand-gesture-recognition-works-in-your-browser">
          how hand gesture recognition works
        </Link>
        , which explains how a camera image is turned into a digital hand skeleton.
      </p>

      <h2>Tell us what is missing</h2>
      <p>
        If you have an image where the tool does something surprising, or you want a feature added, please{" "}
        <Link to="/contact">send us a message</Link>.
      </p>
      <div className="mt-6">
        <Link
          to="/tools/object-detection"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold !text-primary-foreground !no-underline transition hover:opacity-90"
        >
          Open Object Detection <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <BlogSources
        verified="November 2026"
        note="Object Detection uses a small, fast general-purpose model. It makes mistakes and should not be used for safety, security, medical or legal decisions."
        items={[
          {
            label: "TensorFlow.js models — Object Detection (coco-ssd) README",
            href: "https://unpkg.com/@tensorflow-models/coco-ssd@2.2.3/README.md",
          },
          {
            label: "Lin et al. (2014) — Microsoft COCO: Common Objects in Context (arXiv)",
            href: "https://arxiv.org/abs/1405.0312",
          },
        ]}
      />
    </BlogPostLayout>
  );
}
