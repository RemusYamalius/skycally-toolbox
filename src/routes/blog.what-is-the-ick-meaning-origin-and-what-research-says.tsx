import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BlogPostLayout } from "@/components/blog-post-layout";
import { getBlogPostBySlug } from "@/lib/blog";
import { buildPageMeta } from "@/lib/seo";
import { BlogSources } from "@/components/blog-sources";

const post = getBlogPostBySlug("what-is-the-ick-meaning-origin-and-what-research-says")!;

export const Route = createFileRoute("/blog/what-is-the-ick-meaning-origin-and-what-research-says")({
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
        You liked them yesterday. Then you watched them sprint for a bus, or heard how they say &ldquo;pasta,&rdquo; and
        something inside you switched off. People call that feeling &ldquo;the ick.&rdquo; It is one of the most
        talked-about ideas in modern dating, and it is also a surprisingly good way to learn what you notice, what you
        forgive, and what you only think you mind. This guide explains where the word comes from, what researchers have
        found so far, what the Skycally <Link to="/tools/ick-test">Ick Test</Link> measures and how its score is worked
        out, and how to use the result sensibly.
      </p>

      <h2>What the ick is</h2>
      <p>
        The ick is a sudden feeling of disgust or turn-off towards someone you were attracted to, usually set off by a
        small, harmless behaviour. Wikipedia describes it as a cringey, unsettling feeling that makes a person you liked
        feel repulsive, and it separates icks from serious incompatibilities such as disagreeing about having children or
        holding very different beliefs. The thing that defines an ick is that it is out of proportion. The trigger is
        tiny, the reaction is large, and the person often cannot explain it.
      </p>

      <h2>Where the word comes from</h2>
      <ul>
        <li>
          <strong>1998:</strong> according to Wikipedia, the first documented use of the word in this sense is in an
          episode of the television series <em>Ally McBeal</em>.
        </li>
        <li>
          <strong>2003:</strong> an episode of <em>Sex and the City</em> titled &ldquo;The Ick Factor&rdquo; used the
          phrase.
        </li>
        <li>
          <strong>2017:</strong> Olivia Attwood helped spread the term on the British show <em>Love Island</em>,
          saying, &ldquo;It&rsquo;s just ick. I can&rsquo;t shake it off.&rdquo;
        </li>
        <li>
          <strong>2020 onwards:</strong> the word became common on TikTok, where many videos list a person&rsquo;s
          personal icks.
        </li>
      </ul>
      <p>
        So the feeling is older than the app, but social media gave it a shared vocabulary. Once people could say
        &ldquo;that gives me the ick,&rdquo; they could compare lists, and a private reaction turned into a game.
      </p>

      <h2>What research has found</h2>
      <p>
        Scientific work on the ick is new and small. One published study is a good example of what is known and what is
        not. In 2025, Collisson, Saunders and Yin published &ldquo;The ick: Disgust sensitivity, narcissism, and
        perfectionism in mate choice thresholds&rdquo; in <em>Personality and Individual Differences</em>. The British
        Psychological Society&rsquo;s Research Digest summarised it. The main points were:
      </p>
      <ul>
        <li>
          The researchers first looked at videos tagged #theick on TikTok to find common triggers, then asked 125 single
          adults to rate how likely each trigger would be to give them the ick.
        </li>
        <li>
          About half of the participants already knew the term. Once it was explained, 64 percent said they had
          experienced the ick. Women were more familiar with the term and more likely to say they had felt it than men.
        </li>
        <li>
          On average, people reported around ten icks in their dating history. After getting the ick, 42 percent said
          they had stopped seeing someone, and 26 percent said they had ended the relationship straight away.
        </li>
        <li>
          People who were more sensitive to disgust in general were more likely to have experienced the ick, and people
          with higher standards for partners, or with more grandiose narcissism, reacted more strongly to icks.
        </li>
        <li>
          The triggers included public embarrassment, annoying speech, too much focus on social media, and physical
          appearance.
        </li>
      </ul>
      <p>
        Three cautions apply. The sample was small. The ratings were hypothetical, and past dating history was
        self-reported. And the results show associations, not causes. The Research Digest also notes that the study does
        not settle whether the ick protects people by steering them away from bad partners or simply makes them pickier
        than they need to be. Some icks may flag real warning signs, while many are trivial. That is an honest summary of
        where the science stands: interesting, early and unfinished.
      </p>

      <h2>What the Ick Test measures</h2>
      <p>
        The Ick Test is a game, not a psychological assessment. It does one narrow thing: it shows you a series of small
        behaviours and records, for each, whether it would give you the ick. The details are simple:
      </p>
      <ul>
        <li>
          <strong>The pool:</strong> 200 original icks in seven categories: appearance, habits, texting, social, dating,
          food and general.
        </li>
        <li>
          <strong>The round:</strong> 30 cards. The test draws a share from each category you have switched on and mixes
          them. If you leave only one category on, a few cards from other categories can be added to fill the round.
        </li>
        <li>
          <strong>Your answers:</strong> choose &ldquo;That&rsquo;s an Ick&rdquo; or &ldquo;Not for me,&rdquo; using the
          buttons or by swiping the card to the right or left.
        </li>
        <li>
          <strong>Your own icks:</strong> you can add your own. They are saved in your browser only, and up to five of
          them are mixed into each round.
        </li>
      </ul>

      <h2>How the score is worked out</h2>
      <p>
        Your Ick Sensitivity Score is the number of cards you marked as an ick, divided by the number of cards you
        answered, shown as a rounded percentage. There is no hidden weighting, and every card counts the same. Rate nine
        of thirty as icks and your score is 30 percent. The score then falls into one of five tiers:
      </p>
      <ul>
        <li><strong>Up to 20 percent:</strong> Ick-Proof.</li>
        <li><strong>21 to 40 percent:</strong> Pretty Chill.</li>
        <li><strong>41 to 60 percent:</strong> Selective.</li>
        <li><strong>61 to 80 percent:</strong> High Standards.</li>
        <li><strong>81 to 100 percent:</strong> One Ick Away.</li>
      </ul>
      <p>
        The tier names are jokes. The score is also relative to the cards you were dealt, because each round is a random
        sample. Two rounds taken an hour apart can give different numbers, and that is normal. If you want a steadier
        picture, play a few rounds and look at the pattern rather than a single result.
      </p>

      <h2>Reading your biggest ick category</h2>
      <p>
        The result also names the category in which you marked the most icks. For many people that is the more
        interesting part of the result. Someone who shrugs at appearance icks but is unforgiving about texting may be
        telling you something about what they value, such as effort, consideration or manners. Treat it as a prompt for
        thought. It is based on thirty quick reactions, so it describes this round and not your whole personality.
      </p>

      <h2>Ways to play</h2>
      <ol>
        <li>
          <strong>Alone, for curiosity.</strong> Go through a round quickly and trust your first reaction, because the
          ick is a gut response and overthinking spoils it.
        </li>
        <li>
          <strong>With friends.</strong> Each person plays a round, then you compare. The disagreements are the fun
          part. A friend&rsquo;s deal-breaker is often something you had never noticed.
        </li>
        <li>
          <strong>With a partner, kindly.</strong> Playing together can start a light conversation about habits. Choose
          your moment, and keep it playful. Nobody enjoys a list of their own flaws read out by someone they love.
        </li>
        <li>
          <strong>As a writing or conversation prompt.</strong> Use your custom icks to capture the oddly specific ones
          you have always had, and see whether your friends share them.
        </li>
        <li>
          <strong>Sharing the result.</strong> The Copy Result button builds a short message with an emoji grid, one
          emoji per card, your score, your tier and your biggest ick category, ready to paste into a group chat.
        </li>
      </ol>

      <h2>Using the ick well</h2>
      <p>
        A funny quiz is a good place to notice something useful: not every ick is the same kind of signal. It can help
        to sort your own into three groups.
      </p>
      <ul>
        <li>
          <strong>Trivial and cosmetic.</strong> The way someone walks, a hat they like, a phrase they overuse. These
          often fade once you know the person, and ending something over them may be a loss.
        </li>
        <li>
          <strong>Mismatched style.</strong> Different attitudes to time, tidiness, phones or money. These can matter if
          they keep repeating, and they are worth talking about.
        </li>
        <li>
          <strong>Real warning signs.</strong> Disrespect, cruelty or contempt for other people can look like an ick
          at first, but they are not trivial. If something makes you uneasy about how a person treats others, take that
          seriously and do not laugh it off.
        </li>
      </ul>
      <p>
        Also remember that the ick often arrives early in a relationship, before shared history has built the loyalty
        that helps people overlook small flaws. If you notice that you get the ick quickly and often, a quiet question
        may help: is this person the problem, or is a very high bar the problem? Only you can answer that.
      </p>

      <h2>What the test is not</h2>
      <ul>
        <li>It is not a diagnosis, a compatibility test or dating advice.</li>
        <li>
          It does not tell you whether to end a relationship. A high score does not mean you are unreasonable, and a
          low one does not mean you have no standards.
        </li>
        <li>
          The icks in the list are jokes about everyday behaviour. They are not judgements about who people are, and
          they should not be used to mock a real person.
        </li>
        <li>
          If you want to understand patterns in how you relate to partners, a different kind of tool is more
          appropriate. Our <Link to="/tools/attachment-style-test">Attachment Style Test</Link> and our guide to{" "}
          <Link to="/blog/attachment-styles-explained">attachment styles</Link> are a better place to start.
        </li>
      </ul>

      <h2>Privacy</h2>
      <p>
        Your answers are processed in your browser, and the test does not send them to our servers. The only thing
        stored is the list of custom icks you choose to add, which stays in your browser&rsquo;s local storage on that
        device. Clearing your site data removes it.
      </p>

      <h2>More games for a group</h2>
      <p>
        If your group enjoys this kind of game, try{" "}
        <Link to="/tools/never-have-i-ever">Never Have I Ever</Link>,{" "}
        <Link to="/tools/would-you-rather">Would You Rather</Link> or{" "}
        <Link to="/tools/truth-or-dare">Truth or Dare</Link>. The guide to{" "}
        <Link to="/blog/how-to-play-truth-or-dare-rules-and-ideas">playing Truth or Dare well</Link> also has useful
        ideas for keeping any group game friendly.
      </p>

      <h2>Tell us what is missing</h2>
      <p>
        If you have an ick we should add to the list, or a category you would like to see, please{" "}
        <Link to="/contact">send us a message</Link>.
      </p>
      <div className="mt-6">
        <Link
          to="/tools/ick-test"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold !text-primary-foreground !no-underline transition hover:opacity-90"
        >
          Take the Ick Test <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <BlogSources
        verified="November 2026"
        note="The Ick Test is a game, not a psychological assessment. The study summarised here is small and correlational, so treat its findings as early evidence."
        items={[
          {
            label: "Wikipedia — The ick",
            href: "https://en.wikipedia.org/wiki/The_ick",
          },
          {
            label: "BPS Research Digest — A new study nails down the ick (summary of Collisson, Saunders and Yin, 2025, Personality and Individual Differences)",
            href: "https://bps.org.uk/research-digest/new-study-nails-down-ick",
          },
        ]}
      />
    </BlogPostLayout>
  );
}
