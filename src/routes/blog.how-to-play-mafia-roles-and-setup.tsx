import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BlogPostLayout } from "@/components/blog-post-layout";
import { getBlogPostBySlug } from "@/lib/blog";
import { buildPageMeta } from "@/lib/seo";
import { BlogSources } from "@/components/blog-sources";

const post = getBlogPostBySlug("how-to-play-mafia-roles-and-setup")!;

export const Route = createFileRoute("/blog/how-to-play-mafia-roles-and-setup")({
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
        Mafia is a game of hidden roles, bluffing and argument. A few players secretly belong to the Mafia, everyone
        else is a townsperson, and the town must work out who is lying before it is too late. The game needs very
        little: a group of friends, a narrator, and a way to hand out the secret roles fairly. This guide explains the
        roles, how a round works, how many Mafia members to use for your group size, and how to hand out roles with the
        Skycally <Link to="/tools/role-spinner">Role Spinner</Link> without anyone peeking.
      </p>

      <h2>Where Mafia comes from</h2>
      <p>
        Mafia was created by Dmitry Davidoff, a psychology student at Moscow State University. Wikipedia gives 1986 in
        its introduction, but Davidoff himself dates the first game to the spring of 1987, in the university&rsquo;s
        Psychology Department. His original rules had no special roles at all. The detective and the doctor were added
        in later versions, and in 1997 Andrew Plotkin gave the game a werewolf theme, which is why you will also see it
        called Werewolf. The core rules are the same in both, so this guide applies to either.
      </p>

      <h2>The roles</h2>
      <ul>
        <li>
          <strong>Townspeople</strong> (also called villagers or innocents) are the uninformed majority. They know only
          how many Mafia members are in the game, and they try to find and remove them.
        </li>
        <li>
          <strong>Mafia</strong> is the informed minority. The Mafia players learn who each other are at the start, and
          at night they choose a victim together.
        </li>
        <li>
          <strong>Detective</strong> (also called sheriff, commandant or police) is on the town&rsquo;s side. Each night
          the detective points at one player, and the narrator secretly shows whether that player is Mafia or innocent.
        </li>
        <li>
          <strong>Doctor</strong> (also called bodyguard or guardian angel) chooses one player to protect each night. A
          protected player survives an attack that night. Typically the doctor may protect themselves but may not
          protect the same person two nights in a row.
        </li>
        <li>
          <strong>Narrator</strong> (also called the moderator) does not play. The narrator runs the night and day
          phases, gives secret information to the special roles and announces who has died.
        </li>
      </ul>

      <h2>How a round works</h2>
      <p>
        The game alternates between night and day. At <strong>night</strong>, everyone closes their eyes. The narrator
        wakes the Mafia, who silently agree on a victim. Then the doctor and the detective each wake and make their
        choices. At <strong>day</strong>, everyone opens their eyes and the narrator announces who died in the night.
        The players discuss, accuse one another and vote. If more than half of the players vote against the accused
        player, that player is out and night begins again.
      </p>
      <p>
        The town wins when every Mafia member has been eliminated. The Mafia wins when it reaches numerical parity with
        the innocents, meaning it can no longer be outvoted.
      </p>

      <h2>How many Mafia members should you use?</h2>
      <p>There is no single correct number, and the published advice differs:</p>
      <ul>
        <li>
          Davidoff&rsquo;s original rules suggest about a third of the players, rounded to the nearest whole number.
        </li>
        <li>Andrew Plotkin recommends exactly two Mafia members for his Werewolf version.</li>
        <li>
          KQED&rsquo;s guide to the game gives one example for thirteen players: three Mafia, one detective, one doctor,
          one narrator and eight civilians.
        </li>
      </ul>
      <p>
        These are starting points for a first game, based on those sources. Adjust them after you have played once.
      </p>
      <ul>
        <li>
          <strong>6 players:</strong> 2 Mafia, 1 detective, 3 townspeople
        </li>
        <li>
          <strong>9 players:</strong> 3 Mafia, 1 detective, 1 doctor, 4 townspeople
        </li>
        <li>
          <strong>12 players:</strong> 3 Mafia, 1 detective, 1 doctor, 7 townspeople
        </li>
        <li>
          <strong>15 players:</strong> 4 Mafia, 1 detective, 1 doctor, 9 townspeople
        </li>
      </ul>
      <p>
        If the Mafia wins every game, remove one Mafia member or add a protective role. If the town wins every game,
        add one. Remember that the narrator is an extra person who does not count among the players.
      </p>

      <h2>Handing out roles with the Role Spinner</h2>
      <p>
        Dealing cards works, but someone has to prepare them, and a spinner adds a little suspense. Here is exactly how
        the tool works.
      </p>
      <ol>
        <li>
          <strong>Enter the players.</strong> Add every player&rsquo;s name. The tool needs at least two.
        </li>
        <li>
          <strong>Set the roles.</strong> Choose how many of each role you need. The default setup for six players is
          one Mafia, one doctor, one sheriff and three citizens, which is a light game that is good for learning. You
          can rename any role and add your own, such as Bodyguard or Jester.
        </li>
        <li>
          <strong>Make the totals match.</strong> The number of roles must equal the number of players. If they differ,
          the tool shows a warning and will not start.
        </li>
        <li>
          <strong>Spin the name wheel.</strong> The wheel lands on one player. That player takes the device.
        </li>
        <li>
          <strong>Spin the role wheel.</strong> The wheel lands on one of the roles still left, and a pop-up shows the
          player&rsquo;s name and role. When the player has seen it, press Next Player.
        </li>
        <li>
          <strong>Repeat until everyone has a role.</strong> Each role is used up as it is assigned, so the last player
          receives whatever remains. Every spin is random, and the roles left on the wheel appear once for each copy.
        </li>
        <li>
          <strong>Copy the results if you need them.</strong> The final screen lists every player with their role, and
          one button copies the table as plain text for the narrator.
        </li>
      </ol>

      <h2>Keeping the roles secret</h2>
      <p>
        The tool works on one device, and the pop-up shows a role on the screen for as long as it is open. That means
        privacy depends on how you hold the device:
      </p>
      <ul>
        <li>
          Have the narrator run the tool, since the narrator needs to know every role anyway, and hold the screen toward
          one player at a time.
        </li>
        <li>
          Or pass the device from player to player, and ask everyone else to look away while the role is shown.
        </li>
        <li>
          Do not show the final results screen to the group. It lists every role. Only the narrator should see it, or
          save it for the end of the game.
        </li>
      </ul>
      <p>
        Names and roles stay in your browser and are not sent to a server, so it is safe to use even if you are
        screen-sharing, as long as you keep the final table off the shared screen.
      </p>

      <h2>Tips for a good first game</h2>
      <ul>
        <li>
          <strong>Get enough players.</strong> KQED&rsquo;s guide suggests at least ten. Smaller groups can still play
          with a lighter setup like the six-player one above.
        </li>
        <li>
          <strong>Choose a calm narrator.</strong> The narrator keeps the pace, so pick someone who is comfortable
          running the room and who does not mind not playing.
        </li>
        <li>
          <strong>Start with the simple roles.</strong> Mafia, detective, doctor and townspeople are enough. Add special
          roles once everyone knows the flow.
        </li>
        <li>
          <strong>Agree the rules out loud before night one.</strong> Can the doctor protect themselves? How many votes
          does an accusation need? Disputes are common when the answers are unclear.
        </li>
        <li>
          <strong>Keep arguments about the game.</strong> Accusing someone of lying about a role is part of the fun.
          Personal attacks are not.
        </li>
      </ul>

      <h2>Other games that use hidden roles</h2>
      <p>
        The Role Spinner is not limited to Mafia. Rename the roles and it works for Werewolf, for classroom role-play,
        or for any activity where each person should secretly receive a different part. If your group is looking for
        something lighter, our <Link to="/tools/truth-or-dare">Truth or Dare spinner</Link> and{" "}
        <Link to="/tools/would-you-rather">Would You Rather</Link> tool suit a smaller crowd.
      </p>

      <h2>Tell us what is missing</h2>
      <p>
        If you have a role setup that works well for your group, or something you wish the spinner could do, please{" "}
        <Link to="/contact">send us a message</Link>.
      </p>
      <div className="mt-6">
        <Link
          to="/tools/role-spinner"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold !text-primary-foreground !no-underline transition hover:opacity-90"
        >
          Open the Role Spinner <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <BlogSources
        verified="November 2026"
        note="Group-size setups on this page are starting points based on the sources below, not official rules. Adjust them after your first game."
        items={[
          {
            label: "Wikipedia — Mafia (party game)",
            href: "https://en.wikipedia.org/wiki/Mafia_(party_game)",
          },
          {
            label: "KQED — How to play Mafia: an in-depth guide to the perfect holiday game",
            href: "https://www.kqed.org/pop/10178/how-to-play-mafia-an-in-depth-guide-to-the-perfect-holiday-game",
          },
        ]}
      />
    </BlogPostLayout>
  );
}
