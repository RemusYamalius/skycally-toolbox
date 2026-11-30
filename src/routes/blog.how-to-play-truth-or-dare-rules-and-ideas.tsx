import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BlogPostLayout } from "@/components/blog-post-layout";
import { getBlogPostBySlug } from "@/lib/blog";
import { buildPageMeta } from "@/lib/seo";
import { BlogSources } from "@/components/blog-sources";

const post = getBlogPostBySlug("how-to-play-truth-or-dare-rules-and-ideas")!;

export const Route = createFileRoute("/blog/how-to-play-truth-or-dare-rules-and-ideas")({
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
        Truth or Dare is one of the simplest party games there is: no board, no cards, no setup. A player chooses to
        answer a question honestly or to carry out a dare, and the group does the rest. The simplicity is also why it
        goes wrong so often. Without a few agreed rules, the game drifts toward questions that embarrass people and dares
        that nobody enjoys. This guide covers where the game comes from, the rules, how to set up house rules, how to
        write good questions and safe dares, and how to use the Skycally{" "}
        <Link to="/tools/truth-or-dare">Truth or Dare spinner</Link> to keep things moving.
      </p>

      <h2>An old game</h2>
      <p>
        Truth or Dare is much older than most people expect. Wikipedia notes that a version called &ldquo;questions and
        commands&rdquo; is recorded as early as 1712, described as a Christmas game in which a commander made the
        players answer a question, and anyone who refused or failed paid a forfeit or had their face dirtied. The
        English caricaturist James Gillray drew a game of Questions and Commands in 1788. Some writers trace the idea
        back further, to ancient Greek command games in which a king chosen by lot ordered the others what to do. The
        modern game keeps the same bargain: you either give something of yourself or you do something silly.
      </p>
      <p>
        If you are curious about why people open up to near-strangers in games like this, we wrote about it in{" "}
        <Link to="/blog/psychology-behind-truth-or-dare">The Psychology Behind Truth or Dare</Link>.
      </p>

      <h2>The basic rules</h2>
      <ol>
        <li>Players sit in a circle or on a call. Choose who goes first.</li>
        <li>The player whose turn it is chooses Truth or Dare.</li>
        <li>On Truth, the player answers a question honestly. On Dare, the player carries out a challenge.</li>
        <li>Play moves to the next player, and the game continues until the group decides to stop.</li>
      </ol>
      <p>
        That is the whole game. Everything else is about making it fun for everyone in the room.
      </p>

      <h2>Agree on house rules first</h2>
      <p>
        These are suggestions, not official rules, but groups that agree on them before the first turn have fewer
        arguments:
      </p>
      <ul>
        <li>
          <strong>Anyone can pass.</strong> Decide in advance what a pass costs. A good option is a limit of two passes
          per player, or answering an easier question instead. Avoid penalties that involve drinking or anything
          physical.
        </li>
        <li>
          <strong>No one is forced.</strong> If a question or dare makes a player uncomfortable, they can pass without
          explaining why.
        </li>
        <li>
          <strong>What is said stays here.</strong> Truths should not be repeated outside the group.
        </li>
        <li>
          <strong>No recording or posting without permission.</strong> This includes photos of dares.
        </li>
        <li>
          <strong>Match the group.</strong> A game with close friends, a work team, a family and a group of teenagers
          each need different questions.
        </li>
      </ul>

      <h2>How the Skycally spinner works</h2>
      <p>
        The spinner replaces the bottle and the deck of cards. You choose which kind of challenge you want, spin, and it
        shows a random prompt. Here are the details that matter:
      </p>
      <ul>
        <li>
          <strong>Three modes.</strong> Switch Truth and Dare on or off, keeping at least one on. With both on, each
          spin lands on Truth or Dare at random. With one on, every spin gives that kind.
        </li>
        <li>
          <strong>It picks the challenge, not the player.</strong> The group decides whose turn it is. A simple habit is
          that the person who has just finished passes the phone to the next player.
        </li>
        <li>
          <strong>61 truths and 61 dares are built in.</strong> They are written for teens and adults at social
          gatherings: revealing and silly, but not explicit.
        </li>
        <li>
          <strong>Prompts can repeat.</strong> Every spin draws at random from the whole deck, so over a long game you
          may see the same prompt twice. Skip it and spin again.
        </li>
        <li>
          <strong>Add your own.</strong> Open Customize questions to add truths and dares for your group, or turn on Use
          custom only to play with nothing but your own list. Your prompts are saved in your own browser, not on a
          server, so they are there next time you play on the same device.
        </li>
      </ul>
      <p>
        One caution about the built-in deck: a few dares involve food, a marker on the face or phoning someone. Skip
        anything that does not suit your group, and if you are playing with younger children, use custom-only mode with
        prompts you have written yourself.
      </p>

      <h2>How to write good truths</h2>
      <p>
        The best truth questions are about the player&rsquo;s own life, are easy to start answering, and leave room for
        a story. Questions that only need a yes or no usually end the moment they begin.
      </p>
      <ul>
        <li>
          <strong>Light:</strong> What is the most embarrassing song you know every word to? What is the strangest food
          you have ever liked?
        </li>
        <li>
          <strong>Medium:</strong> What is a skill you pretend to have but do not? What is the best lie you told as a
          child?
        </li>
        <li>
          <strong>Deeper:</strong> What is something you were wrong about for a long time? Who in this room taught you
          something that stayed with you?
        </li>
      </ul>
      <p>
        Avoid questions that expose other people, that ask about a player&rsquo;s health, money or family problems, or
        that could be used against someone later. If a question needs the answerer to blame someone else, it is probably
        the wrong question.
      </p>

      <h2>How to write good dares</h2>
      <p>A good dare passes four tests:</p>
      <ol>
        <li>
          <strong>It is safe.</strong> No heights, fire, sharp objects, speed or anything that could injure someone. Be
          careful with food, because allergies are common and a player may not want to say so in front of a group.
        </li>
        <li>
          <strong>It is quick.</strong> Under a minute. A dare that takes a long time stops the game for everyone else.
        </li>
        <li>
          <strong>It is reversible.</strong> Nothing permanent, nothing that damages property, nothing that cannot be
          washed off. If you use face paint or markers, use ones made for skin.
        </li>
        <li>
          <strong>It is playable in the room.</strong> It should not depend on a stranger, a neighbour or a shop. On a
          video call, it should work through a camera.
        </li>
      </ol>
      <p>
        Examples that pass: do your best impression of someone in the room, speak in a silly accent for three turns,
        tell the story of your day as a sports commentary, or hold a plank for fifteen seconds if you are able to.
      </p>
      <p>
        It is worth being strict about swallowing dares. A 2013 paper in the journal <em>Pediatrics</em> described the
        &ldquo;cinnamon challenge,&rdquo; in which people try to swallow a spoonful of dry cinnamon. The authors reported
        178 calls to US poison control centres in the first half of 2012 and cases of adolescents who needed ventilator
        support, and warned that the challenge is likely to be damaging to the lungs. A dare that looks harmless can
        carry a real medical risk.
      </p>

      <h2>Variations to keep a long game fresh</h2>
      <ul>
        <li>
          <strong>Truth chain:</strong> after a truth is answered, the next player must answer the same question.
        </li>
        <li>
          <strong>Group dare:</strong> everyone does the dare together, so no one feels singled out.
        </li>
        <li>
          <strong>Swap:</strong> a player may hand their dare to another player once per game, and that player may
          accept or pass.
        </li>
        <li>
          <strong>Player-written deck:</strong> everyone secretly writes three truths and three dares on paper or in
          custom mode, and the group plays with those. The prompts are funnier because they come from people who know
          each other.
        </li>
      </ul>

      <h2>Playing online or with a mixed group</h2>
      <p>
        On a video call, share the spinner&rsquo;s screen or read the prompts aloud, and choose dares that only need a
        camera. With a mixed-age group, write your own deck and keep it to topics that everyone is comfortable
        discussing. For a work team, light truths such as favourite meals and funniest travel moments work well as an
        icebreaker, and dares should be skipped entirely.
      </p>

      <h2>Tell us what is missing</h2>
      <p>
        If you have prompts that work well for your group, or a rule you would like the spinner to support, please{" "}
        <Link to="/contact">send us a message</Link>.
      </p>
      <div className="mt-6">
        <Link
          to="/tools/truth-or-dare"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold !text-primary-foreground !no-underline transition hover:opacity-90"
        >
          Open the Truth or Dare spinner <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <BlogSources
        verified="November 2026"
        note="House rules and variations on this page are suggestions, not official rules. Always let players pass, and never push anyone into a dare that is unsafe."
        items={[
          {
            label: "Wikipedia — Truth or dare?",
            href: "https://en.wikipedia.org/wiki/Truth_or_dare%3F",
          },
          {
            label: "Grant-Alfieri, Schaechter and Lipshultz (2013) — Ingesting and aspirating dry cinnamon by children and adolescents: the cinnamon challenge, Pediatrics",
            href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3639465",
          },
        ]}
      />
    </BlogPostLayout>
  );
}
