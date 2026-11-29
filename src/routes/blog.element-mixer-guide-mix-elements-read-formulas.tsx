import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BlogPostLayout } from "@/components/blog-post-layout";
import { getBlogPostBySlug } from "@/lib/blog";
import { buildPageMeta } from "@/lib/seo";
import { BlogSources } from "@/components/blog-sources";

const post = getBlogPostBySlug("element-mixer-guide-mix-elements-read-formulas")!;

export const Route = createFileRoute("/blog/element-mixer-guide-mix-elements-read-formulas")({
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
        The <Link to="/tools/element-mixer">Element Mixer</Link> turns the periodic table into a playground. You pick
        elements, choose how many atoms of each you want, press Mix, and see what you have made. It looks like a game,
        but it also teaches something real: what a chemical formula means, why amounts matter, and how a handful of
        elements make up the things around you. This guide explains how to use it well, which combinations to try first,
        and what the tool does and does not do.
      </p>

      <h2>What the Element Mixer is, and what it is not</h2>
      <p>
        All 118 elements of the periodic table are available. You can combine up to 6 different elements at once, with
        up to 24 atoms of each. When you press Mix, the tool shows the formula you built. If that formula is one of the
        roughly 60 substances in our lab database, you also get its name, a short description, what it is used for, and
        a fun fact.
      </p>
      <p>
        It is important to be clear about the limits. The Element Mixer is a learning game, not a reaction simulator. It
        does not model temperature, pressure, catalysts or balanced equations, and it does not tell you whether two
        elements would actually react if you put them together. Think of it as a way to explore formulas and familiar
        substances, not as a lab experiment.
      </p>

      <h2>How to use it, step by step</h2>
      <ol>
        <li>
          <strong>Pick your elements.</strong> Click any element on the periodic table to add it to the Mixer. On a
          phone, the Quick Add row gives you one-tap access to the most common ones.
        </li>
        <li>
          <strong>Set the number of atoms.</strong> Use the plus and minus buttons on each element card. Every element
          starts at one atom.
        </li>
        <li>
          <strong>Press Mix.</strong> The result panel shows the formula you built.
        </li>
        <li>
          <strong>Read the result.</strong> For a known substance you see its name, category and description. For
          anything else you see the formula and a short general note.
        </li>
        <li>
          <strong>Share or start again.</strong> On a phone the Share button opens your share sheet; on a computer it
          copies a short message with the link. Clear empties the Mixer so you can try something new.
        </li>
      </ol>

      <h2>How to read a chemical formula</h2>
      <p>
        A formula is a recipe written in shorthand. Each letter or pair of letters is an element, and the small number
        after it says how many atoms of that element there are. No number means one atom. So H₂O is two hydrogen atoms
        and one oxygen atom, and NaCl is one sodium atom and one chlorine atom.
      </p>
      <p>
        The numbers matter a great deal. The same elements in different amounts give completely different substances:
      </p>
      <ul>
        <li>
          <strong>CO</strong> is carbon monoxide, a poisonous gas. <strong>CO₂</strong> is carbon dioxide, the gas you
          breathe out and the one that makes drinks fizzy.
        </li>
        <li>
          <strong>H₂O</strong> is water. <strong>H₂O₂</strong> is hydrogen peroxide, which in weak solutions is used as
          a disinfectant.
        </li>
        <li>
          <strong>O₂</strong> is the oxygen we breathe. <strong>O₃</strong> is ozone. Both are made of nothing but
          oxygen atoms, just arranged differently.
        </li>
      </ul>
      <p>
        A real compound has a fixed ratio of elements. Water is always two parts hydrogen to one part oxygen. If you
        build a ratio that is an exact multiple of a known substance, the Element Mixer tells you so. For example, 4
        hydrogen and 2 oxygen atoms is shown as 2 × water, because that is exactly two water molecules.
      </p>

      <h2>Ten combinations to try first</h2>
      <p>These are all in the lab database. Select the elements, set the counts, and press Mix:</p>
      <ul>
        <li>
          <strong>2 hydrogen + 1 oxygen</strong> gives water, in the Life Essentials category.
        </li>
        <li>
          <strong>1 sodium + 1 chlorine</strong> gives table salt, in Kitchen Chemistry.
        </li>
        <li>
          <strong>1 carbon + 2 oxygen</strong> gives carbon dioxide.
        </li>
        <li>
          <strong>1 sodium + 1 hydrogen + 1 carbon + 3 oxygen</strong> gives baking soda (NaHCO₃). Mix real baking soda
          with vinegar, which is acetic acid and also in the lab, and the fizz you see is carbon dioxide gas.
        </li>
        <li>
          <strong>1 nitrogen + 3 hydrogen</strong> gives ammonia, in Industrial Giants.
        </li>
        <li>
          <strong>2 iron + 3 oxygen</strong> gives iron oxide, the main ingredient of rust, in Minerals &amp; Gems.
        </li>
        <li>
          <strong>1 carbon + 4 hydrogen</strong> gives methane, the main component of natural gas, in Energy &amp;
          Fuels.
        </li>
        <li>
          <strong>3 oxygen</strong> gives ozone.
        </li>
        <li>
          <strong>1 calcium + 1 carbon + 3 oxygen</strong> gives calcium carbonate, the main material of limestone and
          chalk.
        </li>
        <li>
          <strong>6 carbon + 12 hydrogen + 6 oxygen</strong> gives glucose, the sugar your body uses for energy.
        </li>
      </ul>

      <h2>What happens when your mix is not in the database</h2>
      <p>
        The lab holds about 60 common substances, and chemistry holds millions. So most combinations will not be in the
        database, and that is expected. When you build one, the result says &ldquo;Not in our lab database yet&rdquo;
        and gives a short general note, for example that a metal with oxygen is a metal oxide.
      </p>
      <p>
        That message does not mean the compound is imaginary. Iron and oxygen in a 1 to 1 ratio is FeO, a real compound
        called iron(II) oxide. Two carbon atoms and four hydrogen atoms is C₂H₄, ethylene, a very common industrial
        chemical and a gas that helps fruit ripen. Hydrogen, carbon and nitrogen as HCN is hydrogen cyanide, a real and
        very dangerous poison. These are simply not in our small database yet. Such combinations are listed under
        Uncharted Mixes in your progress panel.
      </p>

      <h2>Why mixing on screen is not the same as mixing in real life</h2>
      <p>
        On screen, any elements can be put together. In real life, whether elements combine depends on conditions.
        Hydrogen and oxygen are two gases that can sit side by side without reacting, until a spark or a catalyst sets
        off a violent reaction that makes water. Many elements never combine under ordinary conditions at all, and the
        noble gases barely form compounds.
      </p>
      <p>
        One safety note, since this is a chemistry page: never mix household cleaners to see what happens. Bleach
        combined with ammonia-based cleaners, or with acids such as vinegar, releases toxic gases. The Element Mixer is
        the safe place to experiment.
      </p>

      <h2>Lab Progress: the six categories</h2>
      <p>The Lab Progress panel tracks what you have discovered. The 60 substances are grouped into six categories:</p>
      <ul>
        <li>
          <strong>Life Essentials (6):</strong> water, carbon dioxide, oxygen, nitrogen, ozone and glucose.
        </li>
        <li>
          <strong>Kitchen Chemistry (7):</strong> table salt, baking soda, sugar, potassium chloride, acetic acid,
          citric acid and sodium fluoride.
        </li>
        <li>
          <strong>Lab Classics (12):</strong> acids, bases, peroxide and well-known laboratory compounds.
        </li>
        <li>
          <strong>Energy &amp; Fuels (6):</strong> hydrogen, methane, ethanol, propane, octane and acetylene.
        </li>
        <li>
          <strong>Minerals &amp; Gems (15):</strong> limestone, quartz, rust, gold, silver and other minerals and
          elements.
        </li>
        <li>
          <strong>Industrial Giants (14):</strong> ammonia, sulfuric acid, nitric acid and other chemicals that industry
          uses in huge amounts.
        </li>
      </ul>
      <p>
        Your progress is saved in your own browser, so it is there next time you visit on the same device. It is not
        stored on our servers.
      </p>

      <h2>Challenges for students, teachers and curious minds</h2>
      <ul>
        <li>
          <strong>The CHO hunt.</strong> Fourteen substances in the lab are made only of carbon, hydrogen and oxygen,
          from water to sugar to benzene. How many can you find?
        </li>
        <li>
          <strong>Same elements, different substances.</strong> Find pairs that use the same elements in different
          amounts, such as CO and CO₂, or H₂O and H₂O₂. What changes in the description?
        </li>
        <li>
          <strong>Follow one element.</strong> Six substances in the lab contain sodium and four contain iron. Which
          ones are they, and where do you meet them in daily life?
        </li>
        <li>
          <strong>Break the ratio.</strong> Try 2 hydrogen and 2 oxygen, then 4 hydrogen and 2 oxygen. Why does one give
          hydrogen peroxide and the other two molecules of water?
        </li>
      </ul>

      <h2>Colours on the periodic table</h2>
      <p>
        The table is colour-coded by element family: non-metals, noble gases, alkali metals, alkaline-earth metals,
        metalloids, halogens, post-transition metals, transition metals, lanthanides and actinides. Elements in the same
        family tend to behave in similar ways, which is why sodium and potassium show up in similar substances, and why
        chlorine and fluorine both form salts with them. Watch the colours as you build; they hint at which substances
        an element is likely to appear in.
      </p>

      <h2>Tell us what is missing</h2>
      <p>
        We add substances to the lab over time. If there is a compound you expected to find, or a result that looks
        wrong to you, please <Link to="/contact">send us a message</Link>. For more about what people look for in tools
        like this one, see{" "}
        <Link to="/blog/3-months-of-search-console-data-free-tools-site">
          What People Actually Look For in Free Online Tools
        </Link>
        .
      </p>

      <div className="mt-6">
        <Link
          to="/tools/element-mixer"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold !text-primary-foreground !no-underline transition hover:opacity-90"
        >
          Open the Element Mixer <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <BlogSources
        verified="November 2026"
        note="The Element Mixer is a learning game, not a reaction simulator or safety guide."
        items={[
          {
            label: "IUPAC — Periodic Table of Elements",
            href: "https://iupac.org/what-we-do/periodic-table-of-elements/",
          },
          {
            label: "Washington State Department of Health — Dangers of mixing bleach with cleaners",
            href: "https://doh.wa.gov/node/6001",
          },
        ]}
      />
    </BlogPostLayout>
  );
}
