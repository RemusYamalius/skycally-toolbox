import type { LucideIcon } from "lucide-react";
import {
  FileArchive,
  Video,
  Palette,
  Code2,
  Gauge,
  BarChart3,
  MessageCircleHeart,
  TrendingUp,
  Wallet,
  Brain,
  Users,
  Ban,
  Image as ImageIcon,
  Share2,
  ShieldCheck,
  FlaskConical,
} from "lucide-react";
import type { BlogAccent } from "@/components/blog-hero";

export interface BlogPost {
  slug: string;
  path: string;
  title: string;
  description: string;
  category: string;
  date: string;
  dateLabel: string;
  author: string;
  ctaToolSlug: string;
  heroIcon: LucideIcon;
  heroAccent: BlogAccent;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "compress-pdf-online-free",
    path: "/blog/compress-pdf-online-free",
    title: "How to Compress a PDF Online for Free (No Signup Required)",
    description: "Shrink large PDF files in seconds — right in your browser. No installs, no accounts, no watermarks.",
    category: "PDF & Documents",
    date: "2026-05-16",
    dateLabel: "May 16, 2026",
    author: "Skycally Team",
    ctaToolSlug: "compress-pdf",
    heroIcon: FileArchive,
    heroAccent: "violet",
  },
  {
    slug: "video-to-gif-online-free",
    path: "/blog/video-to-gif-online-free",
    title: "How to Convert Video to GIF Online for Free",
    description: "Turn any video clip into a shareable GIF in seconds — no software needed, works in your browser.",
    category: "Video Tools",
    date: "2026-05-17",
    dateLabel: "May 17, 2026",
    author: "Skycally Team",
    ctaToolSlug: "video-to-gif",
    heroIcon: Video,
    heroAccent: "cyan",
  },
  {
    slug: "best-free-online-tools-for-designers",
    path: "/blog/best-free-online-tools-for-designers",
    title: "Best Free Online Tools for Designers",
    description: "The best browser-based tools for designers — free, no signup, no installs.",
    category: "Design Tools",
    date: "2026-05-22",
    dateLabel: "May 22, 2026",
    author: "Skycally Team",
    ctaToolSlug: "remove-bg",
    heroIcon: Palette,
    heroAccent: "pink",
  },
  {
    slug: "best-free-online-tools-for-developers-2025",
    path: "/blog/best-free-online-tools-for-developers-2025",
    title: "Best Free Online Tools for Developers",
    description: "The best browser-based tools for developers — free, no signup, no installs.",
    category: "Developer Tools",
    date: "2026-06-02",
    dateLabel: "June 2, 2026",
    author: "Skycally Team",
    ctaToolSlug: "json-formatter",
    heroIcon: Code2,
    heroAccent: "violet",
  },
  {
    slug: "how-to-test-internet-speed-online-free",
    path: "/blog/how-to-test-internet-speed-online-free",
    title: "How to Test Your Internet Speed Online — Free & No Signup Required",
    description:
      "Check your download speed, upload speed, ping, and jitter instantly in your browser — no apps, no signup, completely free.",
    category: "Network Tools",
    date: "2026-06-04",
    dateLabel: "June 4, 2026",
    author: "Skycally Team",
    ctaToolSlug: "network-speed-test",
    heroIcon: Gauge,
    heroAccent: "amber",
  },
  {
    slug: "3-months-of-search-console-data-free-tools-site",
    path: "/blog/3-months-of-search-console-data-free-tools-site",
    title: "What People Actually Look For in Free Online Tools",
    description:
      "Games for friends, science you can play with, quick AI tricks and everyday document chores: the patterns we noticed in what visitors search for, and how they shape the way we build.",
    category: "Insights",
    date: "2026-11-27",
    dateLabel: "November 27, 2026",
    author: "Skycally Team",
    ctaToolSlug: "element-mixer",
    heroIcon: TrendingUp,
    heroAccent: "cyan",
  },
  {
    slug: "psychology-behind-truth-or-dare",
    path: "/blog/psychology-behind-truth-or-dare",
    title: "The Psychology Behind Truth or Dare: Why We Confess to Near-Strangers",
    description:
      "Why does a party game get people to admit things they'd never say otherwise? A look at self-disclosure, reciprocity, and the 'stranger on a train' effect behind Truth or Dare.",
    category: "Psychology",
    date: "2026-08-06",
    dateLabel: "August 6, 2026",
    author: "Skycally Team",
    ctaToolSlug: "truth-or-dare",
    heroIcon: MessageCircleHeart,
    heroAccent: "pink",
  },
  {
    slug: "how-we-test-every-skycally-tool",
    path: "/blog/how-we-test-every-skycally-tool",
    title: "How We Test Every Tool Before It Goes Live on Skycally",
    description:
      "Three checks before any tool is published — a phone test, more than one browser, and a privacy review — plus what we cannot promise and what to do if something breaks.",
    category: "Behind the Scenes",
    date: "2026-11-27",
    dateLabel: "November 27, 2026",
    author: "Skycally Team",
    ctaToolSlug: "image-converter",
    heroIcon: ShieldCheck,
    heroAccent: "violet",
  },
  {
    slug: "how-compound-interest-actually-works",
    path: "/blog/how-compound-interest-actually-works",
    title: "How Compound Interest Actually Works: The Math Behind the Calculator",
    description:
      "The real formula behind compound interest, worked examples with actual numbers, why monthly contributions change everything, and the difference between interest rate and APY that most explanations skip.",
    category: "Finance",
    date: "2026-08-08",
    dateLabel: "August 8, 2026",
    author: "Skycally Team",
    ctaToolSlug: "compound-interest",
    heroIcon: TrendingUp,
    heroAccent: "cyan",
  },
  {
    slug: "why-your-paycheck-isnt-what-you-expect",
    path: "/blog/why-your-paycheck-isnt-what-you-expect",
    title: "Why Your Paycheck Isn't What You Expect: FICA, Taxes, and Deductions Explained",
    description:
      "The real math behind the gap between your salary and your take-home pay — Social Security and Medicare tax, the wage base cap high earners hit, and how pre-tax deductions actually work.",
    category: "Finance",
    date: "2026-08-09",
    dateLabel: "August 9, 2026",
    author: "Skycally Team",
    ctaToolSlug: "paycheck-calculator",
    heroIcon: Wallet,
    heroAccent: "amber",
  },
  {
    slug: "psychology-of-jigsaw-puzzles",
    path: "/blog/psychology-of-jigsaw-puzzles",
    title: "The Psychology of Jigsaw Puzzles: Why Your Brain Finds Them So Satisfying",
    description:
      "What's actually happening in your brain when you solve a jigsaw puzzle — the dopamine, the flow state, why it's used in cognitive research, and why unfinished puzzles are so hard to walk away from.",
    category: "Psychology",
    date: "2026-08-10",
    dateLabel: "August 10, 2026",
    author: "Skycally Team",
    ctaToolSlug: "jigsaw-puzzle",
    heroIcon: Brain,
    heroAccent: "violet",
  },
  {
    slug: "attachment-styles-explained",
    path: "/blog/attachment-styles-explained",
    title: "Attachment Styles Explained: What Secure, Anxious, and Avoidant Actually Mean",
    description:
      "Where attachment theory actually comes from, what the four adult attachment styles really describe, and why your style isn't a fixed label you're stuck with forever.",
    category: "Psychology",
    date: "2026-08-10",
    dateLabel: "August 10, 2026",
    author: "Skycally Team",
    ctaToolSlug: "attachment-style-test",
    heroIcon: Users,
    heroAccent: "pink",
  },
  {
    slug: "why-we-rejected-5-tool-ideas",
    path: "/blog/why-we-rejected-5-tool-ideas",
    title: "7 Red Flags in Free Online Tools (and a 1-Minute Privacy Test)",
    description:
      "Uploads you did not expect, account walls after the work, hidden watermarks and fake download buttons: how to spot a risky free online tool and check whether it really works on your device.",
    category: "Privacy & Safety",
    date: "2026-11-27",
    dateLabel: "November 27, 2026",
    author: "Skycally Team",
    ctaToolSlug: "image-compressor",
    heroIcon: Ban,
    heroAccent: "violet",
  },
  {
    slug: "png-vs-jpeg-vs-webp",
    path: "/blog/png-vs-jpeg-vs-webp",
    title: "PNG vs JPEG vs WebP: Which Image Format Should You Actually Use?",
    description:
      "The real difference between lossless and lossy compression, when transparency actually matters, and why WebP usually beats both older formats — with the specific exceptions where it doesn't.",
    category: "Image Tools",
    date: "2026-08-12",
    dateLabel: "August 12, 2026",
    author: "Skycally Team",
    ctaToolSlug: "image-converter",
    heroIcon: ImageIcon,
    heroAccent: "cyan",
  },
  {
    slug: "why-purity-test-quizzes-go-viral",
    path: "/blog/why-purity-test-quizzes-go-viral",
    title: "Why 'Purity Test' Quizzes Keep Going Viral",
    description:
      "A decades-old college tradition keeps resurfacing on every new social platform. The psychology of social comparison, shareable scores, and why a simple checklist format is so hard to walk away from.",
    category: "Psychology",
    date: "2026-08-13",
    dateLabel: "August 13, 2026",
    author: "Skycally Team",
    ctaToolSlug: "purity-test",
    heroIcon: Share2,
    heroAccent: "pink",
  },
  {
    slug: "element-mixer-guide-mix-elements-read-formulas",
    path: "/blog/element-mixer-guide-mix-elements-read-formulas",
    title: "Element Mixer Guide: How to Mix Elements, Read Formulas and Discover Compounds",
    description:
      "A step-by-step guide to the Element Mixer: how to build a formula, ten combinations to try first, what happens when a mix is not in the database, and challenges for students and teachers.",
    category: "Guides",
    date: "2026-11-29",
    dateLabel: "November 29, 2026",
    author: "Skycally Team",
    ctaToolSlug: "element-mixer",
    heroIcon: FlaskConical,
    heroAccent: "cyan",
  },
];

export const getBlogPostBySlug = (slug: string) => blogPosts.find((p) => p.slug === slug);
