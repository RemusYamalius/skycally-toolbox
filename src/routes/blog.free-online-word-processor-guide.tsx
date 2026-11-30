import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BlogPostLayout } from "@/components/blog-post-layout";
import { getBlogPostBySlug } from "@/lib/blog";
import { buildPageMeta } from "@/lib/seo";
import { BlogSources } from "@/components/blog-sources";

const post = getBlogPostBySlug("free-online-word-processor-guide")!;

export const Route = createFileRoute("/blog/free-online-word-processor-guide")({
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
        Sometimes you just need to write a letter, tidy a CV or draft an invoice, and you do not want to sign in to
        anything or install a large office suite. The Skycally{" "}
        <Link to="/tools/word-processor">Word Processor</Link> is a document editor that opens in your browser with no
        account. It gives you an A4 page, the usual formatting tools, templates, and export to Word, PDF or plain text.
        This guide shows what it can do, how to get a clean .docx or PDF out of it, how its automatic saving really
        works, and where it is not the right tool.
      </p>

      <h2>What the editor can do</h2>
      <ul>
        <li>
          <strong>Page and layout:</strong> an A4 page with rulers on the top and the side. Drag the margin markers to
          set your own margins. There is no option for other paper sizes.
        </li>
        <li>
          <strong>Text formatting:</strong> four heading levels, bold, italic, underline, strikethrough, subscript and
          superscript, text colour and highlight, font family and size, and alignment.
        </li>
        <li>
          <strong>Structure:</strong> bulleted and numbered lists, block quotes, horizontal rules, tables, images and
          page breaks.
        </li>
        <li>
          <strong>Writing aids:</strong> find and replace, a reading mode that hides the toolbar, and voice typing in
          several languages.
        </li>
        <li>
          <strong>Right-to-left writing:</strong> a one-click switch to right-to-left text, with Arabic fonts such as
          Cairo, Tajawal, Amiri and Scheherazade New.
        </li>
        <li>
          <strong>Templates:</strong> starting points for a CV, a cover letter, an invoice and an essay.
        </li>
      </ul>

      <h2>From a blank page to a finished file</h2>
      <ol>
        <li>
          <strong>Start from a template or a blank page.</strong> Choosing a template replaces what is in the editor, so
          the tool asks you to confirm if the page is not empty.
        </li>
        <li>
          <strong>Write and format.</strong> Use headings for structure rather than making ordinary text big and bold.
          Headings make a long document easier to scan, and they carry over into Word as real heading styles.
        </li>
        <li>
          <strong>Set the margins.</strong> Turn on the rulers and drag the shaded handles if an assignment or a
          form asks for specific margins.
        </li>
        <li>
          <strong>Export.</strong> Use Export .docx for a Word file, Export PDF for a PDF, or Save .txt for plain text.
        </li>
      </ol>
      <p>
        You can also open an existing file. The editor reads .txt, .html and .docx files, so you can pick up a Word
        document and keep working on it in the browser.
      </p>

      <h2>Getting a good PDF</h2>
      <p>
        The PDF button opens your browser&rsquo;s print window. Choose &ldquo;Save as PDF&rdquo; as the destination, and
        look at the preview before you save. The print window belongs to your browser, so its options differ between
        Chrome, Edge, Firefox and Safari. If your browser adds a date, a page title or a web address at the top and
        bottom of each page, switch off the headers-and-footers option in that window. Check that the page breaks fall
        where you expect before you send the file to anyone.
      </p>

      <h2>Getting a good Word file</h2>
      <p>
        The .docx export converts your headings, paragraphs, lists, block quotes, tables, images, page breaks, text
        colours, highlights and basic styles such as bold and italic into a standard Word document. Two things are worth
        knowing:
      </p>
      <ul>
        <li>
          <strong>Fonts depend on the computer that opens the file.</strong> If you pick a font that is not installed on
          the other person&rsquo;s computer, Word will substitute another one and the layout can shift. Common fonts such
          as Arial and Times New Roman are the safest choice for a file you plan to send.
        </li>
        <li>
          <strong>Open the exported file once before you send it.</strong> A thirty-second look in Word, LibreOffice or
          Google Docs is the quickest way to catch a table or a page break that moved.
        </li>
      </ul>

      <h2>How automatic saving works, and its limits</h2>
      <p>
        The editor saves your document to your browser every 30 seconds, and restores it the next time you open the
        page on the same device and browser. That is convenient, but it is not a cloud backup. The copy lives only in
        your browser&rsquo;s local storage, which is why:
      </p>
      <ul>
        <li>
          Clearing your browser&rsquo;s site data deletes it. Private or incognito windows normally delete it when you
          close them.
        </li>
        <li>
          Browsers can also remove stored data themselves. MDN explains that this can happen when a device is short of
          storage, and that Safari can delete data from a site you have not interacted with for seven days when
          cross-site tracking prevention is on.
        </li>
        <li>
          Local storage has a size limit of roughly 5 to 10 MiB per site. Images are stored inside the document, so a
          file with several large photographs can fill that space. If the browser refuses to save, the editor tells you.
        </li>
        <li>It does not follow you. A document you wrote on your laptop is not on your phone.</li>
      </ul>
      <p>
        The practical rule is simple: export anything important as .docx or PDF, and keep the exported file somewhere
        safe.
      </p>

      <h2>Privacy: what stays on your device</h2>
      <p>
        The text you type is edited and saved in your browser and is not sent to our servers. There are two details to
        know. The page loads its web fonts from Google Fonts, so font files come from the internet, although your text
        does not go with them. And voice typing is different from typing: it uses your browser&rsquo;s speech
        recognition, and MDN notes that, depending on the browser, audio may be sent to an online recognition service. In
        Chrome and Edge that means a service run by Google or Microsoft. If a document is sensitive, type it instead of
        dictating it.
      </p>

      <h2>Writing in Arabic and other right-to-left languages</h2>
      <p>
        Click the right-to-left button to change the direction of a paragraph, then choose an Arabic font from the font
        list. Direction is set per paragraph, so you can mix English and Arabic in one document. The Word export keeps
        the direction of right-to-left paragraphs. For long Arabic documents, check the exported file in Word once to
        confirm that lists and tables look the way you intended.
      </p>

      <h2>What it does not have</h2>
      <p>
        It is a simple editor, and it is better to know the limits before you start a big project. There are no headers,
        footers, page numbers, footnotes, comments or tracked changes, and no way to work on one document with other
        people at the same time. For a dissertation, a legal contract that goes through several rounds of edits, or
        anything that needs page numbers, use a full office suite. For letters, CVs, invoices, essays, notes and quick
        drafts, it is fast and needs nothing from you.
      </p>

      <h2>Useful companions</h2>
      <p>
        The <Link to="/tools/word-counter">Word Counter</Link> checks the length of an essay or an application. If you
        already have a Word file and need a PDF, the <Link to="/tools/word-to-pdf">Word to PDF</Link> tool converts it.
        And if you are preparing a job application, the{" "}
        <Link to="/tools/ai-resume-builder">AI Resume Builder</Link> and{" "}
        <Link to="/tools/ai-cover-letter-generator">AI Cover Letter Generator</Link> can give you a first draft to edit
        here.
      </p>

      <h2>Tell us what is missing</h2>
      <p>
        If a feature you need is missing, or an export did not come out the way you expected, please{" "}
        <Link to="/contact">send us a message</Link>.
      </p>
      <div className="mt-6">
        <Link
          to="/tools/word-processor"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold !text-primary-foreground !no-underline transition hover:opacity-90"
        >
          Open the Word Processor <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <BlogSources
        verified="November 2026"
        note="The Word Processor is a simple editor. It has no headers, footers, page numbers, comments or tracked changes, and your automatic copy lives only in your own browser."
        items={[
          {
            label: "MDN Web Docs — Storage quotas and eviction criteria",
            href: "https://developer.mozilla.org/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria",
          },
          {
            label: "MDN Web Docs — Using the Web Speech API",
            href: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API",
          },
        ]}
      />
    </BlogPostLayout>
  );
}
