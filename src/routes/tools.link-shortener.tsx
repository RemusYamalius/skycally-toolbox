import { createFileRoute, Link } from "@tanstack/react-router";
import { buildPageMeta, toolBySlug, SITE_URL } from "@/lib/seo";
import { tools } from "@/lib/tools";
import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { Copy, Download, Link as LinkIcon, Loader2, Trash2, ExternalLink, Clock } from "lucide-react";

import { ToolPageShell } from "@/components/tool-page-shell";
import { HowToUse } from "@/components/how-to-use";
import { AdZone } from "@/components/ad-zone";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ToolSeoContent from "@/components/tool-seo-content";
import { RelatedTools } from "@/components/related-tools";

// SEO NOTE: unlike word-counter/truth-or-dare/meme-generator, the query
// data for this tool is genuinely thin — no single query has meaningful
// impressions, and combined they're a fraction of this page's 1,211 total
// impressions (most of the traffic here is long-tail we can't see
// individually). What the visible queries do show: every variant, "link
// shortener" or "url shortener", ranks poorly (43-82), and "url shortener"
// phrasing edges out "link shortener" phrasing slightly in this small
// sample. Rather than over-fit to a thin sample, this page was also still
// on the generic buildToolMeta() template (same root-cause pattern as
// meme-generator), and it has a genuine differentiator competitors often
// gate behind a paid tier — a QR code generated alongside the short link —
// that wasn't surfaced anywhere in the title/description. Leaning into
// that differentiator is a more defensible move here than chasing a
// specific underperforming keyword variant off thin data.

export const Route = createFileRoute("/tools/link-shortener")({
  head: () => {
    const tool = toolBySlug("link-shortener", tools);
    const title = "Free Link Shortener with QR Code — No Signup | Skycally";
    const description =
      "Free link and URL shortener with a matching QR code included. Create a short link instantly, no signup needed — works in your browser.";
    const base = buildPageMeta({ title, description, path: tool.path });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": tool.schemaType ?? "SoftwareApplication",
            name: tool.name,
            alternateName: ["URL Shortener", "Short Link Generator", "Link Shortener with QR Code"],
            applicationCategory: tool.schemaCategory ?? "WebApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            url: `${SITE_URL}${tool.path}`,
            description,
            featureList: tool.featureList ?? [],
          }),
        },
      ],
    };
  },
  component: LinkShortener,
});

const WORKER_URL = "https://link-shortener.skycally-tools.workers.dev";
const LS_KEY = "skycally:link-history";
const MAX_HISTORY = 15;

// Cloudflare Turnstile (bot protection). The site key is public by design;
// the secret key lives only in the Worker as the TURNSTILE_SECRET secret.
const TURNSTILE_SITE_KEY = "0x4AAAAAAGUR-IRI6JsWFp4W";
const TURNSTILE_SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme?: "auto" | "light" | "dark";
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let turnstileLoader: Promise<TurnstileApi> | null = null;

function loadTurnstile(): Promise<TurnstileApi> {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (turnstileLoader) return turnstileLoader;
  turnstileLoader = new Promise<TurnstileApi>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = TURNSTILE_SCRIPT_SRC;
    s.async = true;
    s.crossOrigin = "anonymous";
    s.onload = () => {
      if (window.turnstile) resolve(window.turnstile);
      else reject(new Error("turnstile unavailable"));
    };
    s.onerror = () => {
      turnstileLoader = null;
      reject(new Error("turnstile failed to load"));
    };
    document.head.appendChild(s);
  });
  return turnstileLoader;
}

interface HistoryItem {
  original: string;
  short: string;
  slug: string;
  date: string;
}

async function generateQrDataUrl(url: string, color: string): Promise<string> {
  const QR = (await import("qrcode")).default;
  return QR.toDataURL(url, {
    width: 256,
    margin: 2,
    color: { dark: color, light: "#ffffff" },
  });
}

function LinkShortener() {
  const [url, setUrl] = useState("");
  const [alias, setAlias] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [qrColor, setQrColor] = useState("#000000");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [copiedMain, setCopiedMain] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileFailed, setTurnstileFailed] = useState(false);
  const turnstileBox = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetId = useRef<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY);
      if (saved) setHistory(JSON.parse(saved));
    } catch {}
  }, []);

  // Render the Turnstile verification widget once the page has mounted.
  useEffect(() => {
    let cancelled = false;
    loadTurnstile()
      .then((api) => {
        if (cancelled || !turnstileBox.current || turnstileWidgetId.current) return;
        turnstileWidgetId.current = api.render(turnstileBox.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "auto",
          callback: (token) => {
            setTurnstileToken(token);
            setTurnstileFailed(false);
          },
          "expired-callback": () => setTurnstileToken(""),
          "error-callback": () => {
            setTurnstileToken("");
            setTurnstileFailed(true);
          },
        });
      })
      .catch(() => {
        if (!cancelled) setTurnstileFailed(true);
      });
    return () => {
      cancelled = true;
      if (turnstileWidgetId.current && window.turnstile) {
        try {
          window.turnstile.remove(turnstileWidgetId.current);
        } catch {}
      }
      turnstileWidgetId.current = null;
    };
  }, []);

  // A Turnstile token can only be used once, so request a fresh one after each attempt.
  const resetTurnstile = () => {
    setTurnstileToken("");
    if (turnstileWidgetId.current && window.turnstile) {
      try {
        window.turnstile.reset(turnstileWidgetId.current);
      } catch {}
    }
  };

  const saveHistory = (items: HistoryItem[]) => {
    setHistory(items);
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(items));
    } catch {}
  };

  const shorten = async () => {
    const trimmed = url.trim();
    if (!/^https?:\/\/.+/i.test(trimmed)) {
      toast.error("URL must start with http:// or https://");
      return;
    }
    if (!turnstileToken) {
      toast.error("Please complete the verification check first.");
      return;
    }
    setBusy(true);
    setShortUrl("");
    setQrDataUrl("");
    try {
      const res = await fetch(`${WORKER_URL}/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: trimmed,
          alias: alias.trim() || undefined,
          turnstileToken,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to shorten URL");
        return;
      }

      setShortUrl(data.short);

      // Generate QR immediately as data URL
      const dataUrl = await generateQrDataUrl(data.short, qrColor);
      setQrDataUrl(dataUrl);

      // Save to history
      const item: HistoryItem = {
        original: trimmed,
        short: data.short,
        slug: data.slug,
        date: new Date().toLocaleDateString(),
      };
      const next = [item, ...history.filter((h) => h.original !== trimmed)].slice(0, MAX_HISTORY);
      saveHistory(next);
      toast.success("Link shortened!");
    } catch {
      toast.error("Connection error. Please try again.");
    } finally {
      setBusy(false);
      resetTurnstile();
    }
  };

  const updateQrColor = async (color: string) => {
    setQrColor(color);
    if (shortUrl) {
      const dataUrl = await generateQrDataUrl(shortUrl, color);
      setQrDataUrl(dataUrl);
    }
  };

  const downloadQr = () => {
    if (!qrDataUrl) return;
    const a = document.createElement("a");
    a.href = qrDataUrl;
    a.download = "skycally-qr.png";
    a.click();
  };

  const copy = async (text: string, idx?: number) => {
    await navigator.clipboard.writeText(text);
    if (idx !== undefined) {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 2000);
    } else {
      setCopiedMain(true);
      setTimeout(() => setCopiedMain(false), 2000);
    }
    toast.success("Copied!");
  };

  const loadFromHistory = async (item: HistoryItem) => {
    setUrl(item.original);
    setShortUrl(item.short);
    const dataUrl = await generateQrDataUrl(item.short, qrColor);
    setQrDataUrl(dataUrl);
  };

  const removeFromHistory = (idx: number) => {
    saveHistory(history.filter((_, i) => i !== idx));
  };

  const tool = toolBySlug("link-shortener", tools);

  return (
    <ToolPageShell title={tool.name} description={tool.description}>
      {/* ── Input ── */}
      <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
        {/* URL */}
        <div>
          <label className="text-sm font-medium mb-2 block">Long URL</label>
          <div className="flex gap-2 flex-col sm:flex-row">
            <div className="relative flex-1">
              <LinkIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com/very/long/path"
                className="pl-9"
                onKeyDown={(e) => e.key === "Enter" && shorten()}
              />
            </div>
            <Button onClick={shorten} disabled={busy || !url || !turnstileToken} className="sm:w-32">
              {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : "Shorten"}
            </Button>
          </div>
        </div>

        {/* Custom alias */}
        <div>
          <label className="text-sm font-medium mb-2 block">
            Custom alias <span className="text-xs text-muted-foreground font-normal">(optional)</span>
          </label>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-muted-foreground shrink-0">go.skycally.com/</span>
            <Input
              value={alias}
              onChange={(e) => setAlias(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
              placeholder="my-link"
              maxLength={30}
              className="max-w-[200px]"
            />
            {alias && <span className="text-xs text-cyan-400 font-mono">→ go.skycally.com/{alias}</span>}
          </div>
        </div>

        {/* Verification (Cloudflare Turnstile) */}
        <div>
          <div ref={turnstileBox} className="min-h-[65px]" />
          {turnstileFailed && (
            <p className="text-xs text-red-400 mt-1">
              The verification check could not load. Please reload the page, or disable any content blockers for this
              site and try again.
            </p>
          )}
        </div>

        {/* Result */}
        {shortUrl && (
          <div className="pt-4 border-t border-border grid gap-6 md:grid-cols-[1fr,auto] items-start">
            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">Your short link</p>
                <div className="flex items-center gap-2 rounded-lg border border-border bg-background p-3">
                  <a
                    href={shortUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 truncate font-mono text-sm font-semibold"
                    style={{ color: "var(--cyan-brand)" }}
                  >
                    {shortUrl}
                  </a>
                  <Button variant="outline" size="sm" onClick={() => copy(shortUrl)}>
                    {copiedMain ? (
                      "✓"
                    ) : (
                      <>
                        <Copy className="w-3 h-3 mr-1" />
                        Copy
                      </>
                    )}
                  </Button>
                  <a href={shortUrl} target="_blank" rel="noreferrer">
                    <Button variant="outline" size="sm">
                      <ExternalLink className="w-3 h-3" />
                    </Button>
                  </a>
                </div>
              </div>

              {/* QR Color */}
              <div className="flex items-center gap-3">
                <label className="text-xs text-muted-foreground">QR color:</label>
                <input
                  type="color"
                  value={qrColor}
                  onChange={(e) => updateQrColor(e.target.value)}
                  className="w-8 h-8 rounded border border-border cursor-pointer bg-transparent p-0"
                />
                <span className="text-xs font-mono text-muted-foreground">{qrColor}</span>
                <button
                  onClick={() => updateQrColor("#000000")}
                  className="text-xs text-muted-foreground hover:text-foreground transition"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* QR Image */}
            <div className="flex flex-col items-center gap-2">
              {qrDataUrl && (
                <img
                  src={qrDataUrl}
                  alt="QR Code"
                  className="rounded-xl border border-border"
                  width={256}
                  height={256}
                />
              )}
              <Button variant="outline" size="sm" onClick={downloadQr} disabled={!qrDataUrl} className="w-full">
                <Download className="w-4 h-4 mr-1" /> Download QR
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* ── History ── */}
      {history.length > 0 && (
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <h3 className="text-sm font-semibold">Recent Links</h3>
              <span className="text-xs text-muted-foreground">
                ({history.length}/{MAX_HISTORY})
              </span>
            </div>
            <button
              onClick={() => saveHistory([])}
              className="text-xs text-muted-foreground hover:text-red-400 transition"
            >
              Clear all
            </button>
          </div>
          <div className="space-y-2">
            {history.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-xl border border-border bg-background/50 px-3 py-2"
              >
                <div className="flex-1 min-w-0">
                  <a
                    href={item.short}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-mono truncate block font-semibold"
                    style={{ color: "var(--cyan-brand)" }}
                  >
                    {item.short}
                  </a>
                  <p className="text-xs text-muted-foreground truncate">{item.original}</p>
                </div>
                <span className="text-xs text-muted-foreground shrink-0 hidden sm:block">{item.date}</span>
                <div className="flex gap-1 shrink-0">
                  <button
                    onClick={() => copy(item.short, i)}
                    className="p-1.5 rounded-lg hover:bg-secondary transition text-muted-foreground hover:text-foreground"
                    title="Copy"
                  >
                    {copiedIdx === i ? "✓" : <Copy className="w-3 h-3" />}
                  </button>
                  <button
                    aria-label="Load"
                    onClick={() => loadFromHistory(item)}
                    className="p-1.5 rounded-lg hover:bg-secondary transition text-muted-foreground hover:text-foreground"
                    title="Load"
                  >
                    <ExternalLink className="w-3 h-3" />
                  </button>
                  <button
                    aria-label="Delete"
                    onClick={() => removeFromHistory(i)}
                    className="p-1.5 rounded-lg hover:bg-secondary transition text-muted-foreground hover:text-red-400"
                    title="Delete"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="text-sm text-muted-foreground mt-10">
        Just need a plain QR code without a shortened link? Try the{" "}
        <Link to="/tools/qr-generator" className="text-[var(--cyan-brand)] hover:underline">
          QR Code Generator
        </Link>
        . Have a QR code you need to scan or decode instead? Use the{" "}
        <Link to="/tools/qr-reader" className="text-[var(--cyan-brand)] hover:underline">
          QR Reader
        </Link>
        . This page was actually one of 39 tools with a missing ad placement until recently — read{" "}
        <Link to="/blog/silent-bug-costing-ad-revenue-39-pages" className="text-[var(--cyan-brand)] hover:underline">
          how we found and fixed it
        </Link>
        .
      </p>

      <AdZone id="link-shortener-mid" size="728x90" />

      <HowToUse
        steps={[
          "Paste your long URL and optionally type a custom alias like 'my-brand'.",
          "Click Shorten — your branded link go.skycally.com/my-brand is ready instantly.",
          "Copy the short link or download the QR code. Change the QR dot color to match your brand.",
        ]}
      />

      <ToolSeoContent
        title="Free Link Shortener — go.skycally.com Branded Short URLs with QR Code"
        description="Shorten any URL to a branded go.skycally.com link with a custom alias. Includes instant QR code, custom colors, and link history. Free, no signup."
        body={[
          "Skycally's Link Shortener creates branded short URLs on the go.skycally.com domain — powered by Cloudflare Workers and KV, with no dependency on TinyURL or Bitly. Type a custom alias like 'my-brand' and your link becomes go.skycally.com/my-brand instantly. Leave the alias blank for a random 7-character slug. Links are stored permanently in Cloudflare's global edge network and resolve in milliseconds from anywhere in the world.",
          "Every shortened link generates an instant QR code — no extra click needed. The QR code appears immediately after shortening and you can customize the dot color to match your brand, presentation theme, or print material. Download as a high-resolution PNG and use it on business cards, flyers, menus, packaging, or slides. Anyone can scan it with a standard smartphone camera.",
          "Your 15 most recent shortened links are saved locally in your browser's localStorage and displayed in the Recent Links panel. Each entry shows the original URL, the short link, and the creation date. Copy, reload, or delete individual entries at any time. Nothing is stored on Skycally's servers beyond the link mapping itself.",
          "Custom alias shorteners are used in marketing campaigns to create memorable, on-brand links; in print materials where clean URLs matter; in social media posts where character count is limited; and in presentations where a short memorable link is more professional than a long parameter-heavy URL.",
        ]}
        faqs={[
          {
            question: "What domain are the short links on?",
            answer:
              "All links use go.skycally.com — Skycally's own branded subdomain. For example: go.skycally.com/my-link. Powered by Cloudflare Workers and KV with no third-party dependency.",
          },
          {
            question: "Can I choose my own custom alias?",
            answer:
              "Yes. Type your alias in the Custom alias field (letters, numbers, and hyphens only, 3–30 characters). If already taken, you will see an error. Leave blank for a random 7-character slug.",
          },
          {
            question: "Do the short links expire?",
            answer:
              "No. Links are stored with a 5-year TTL in Cloudflare KV and are effectively permanent for any practical use.",
          },
          {
            question: "Does the QR code appear automatically?",
            answer:
              "Yes. The QR code generates instantly as soon as your short link is created — no extra step needed. You can then change the dot color and download it.",
          },
          {
            question: "Can I customize the QR code color?",
            answer:
              "Yes. After shortening, click the color swatch to open a color picker. The QR updates instantly. Ensure strong contrast between the dot color and the white background for reliable scanning.",
          },
          {
            question: "What happens if my alias is already taken?",
            answer:
              "You will see: 'This alias is already taken. Try another.' Choose a different alias or leave the field blank for a unique random slug.",
          },
          {
            question: "Is there a usage limit?",
            answer:
              "The Cloudflare Worker runs on the free plan: 100,000 requests per day. For typical personal and business use this limit is never reached.",
          },
          {
            question: "Is my original URL stored anywhere?",
            answer:
              "The alias-to-URL mapping is stored in Cloudflare KV to enable redirection. Your link history is stored only in your browser's localStorage and never transmitted to any server.",
          },
        ]}
      />

      <RelatedTools currentSlug="link-shortener" />
    </ToolPageShell>
  );
}
