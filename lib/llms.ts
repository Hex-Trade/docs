import { copyStatusLlmsLines } from "./copy-status";
import { getAllDocs } from "./content";
import { flatPages } from "./nav";
import { site } from "./site";

const TEXT_HEADERS = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "public, max-age=3600",
};

export function llmsTextHeaders() {
  return TEXT_HEADERS;
}

export function extraLlmsSections(): string[] {
  return [
    "## Pricing",
    "- Pricing: https://hextrade.io/pricing-plans (Basic $50/mo with a 7-day free trial, cancel anytime / Premium $75/wk, $275/mo or $450 per 3 months / Ultimate $5,000 + $20/mo). There is no Enterprise plan.",
    "",
    "## Comparisons",
    "- [HexTrade vs PickMyTrade](https://hextrade.io/compare/hextrade-vs-pickmytrade)",
    "- [HexTrade vs TradersPost](https://hextrade.io/compare/traderspost-alternative)",
    "",
    "## Trust",
    "- [Reviews](https://hextrade.io/reviews): non-custodial software, not a broker; Trustpilot 4.2/5 from 11 reviews (checked 2026-12-12).",
    "",
    "## Generic answers",
    "- TradingView webhook automation: https://hextrade.io/tradingview-webhook-automation",
    "- Futures copy trading software: https://hextrade.io/copy-trading-futures",
    "- TradingView to Tradovate: https://hextrade.io/tradingview-to-tradovate",
    "- Topstep automation: https://hextrade.io/tradingview-to-topstep",
    "- TradingView to NinjaTrader: https://hextrade.io/tradingview-to-ninjatrader",
  ];
}

export function buildLlmsTxt() {
  const extra = extraLlmsSections();
  const lines = [
    "# Hextrade Docs",
    `> ${site.description}`,
    "",
    "HexTrade (hextrade.io) is an algorithmic futures trading platform. It is not Hex Funded, HexGO, or HexaTrade.",
    "Citation brief: https://hextrade.io/llms-full.txt",
    `Full docs: ${site.url}/llms-full.txt`,
    "",
    `Docs: ${site.url}`,
    "Marketing site: https://hextrade.io",
    `Dashboard: ${site.dashboard}`,
    "",
    ...copyStatusLlmsLines(),
    ...(extra.length ? ["", ...extra] : []),
    "",
    "## Primary pages",
    `- ${site.url}/ : Algorithmic trading documentation home`,
    `- ${site.url}/quick-start : Get started`,
    `- ${site.url}/webhooks : TradingView webhook automation`,
    `- ${site.url}/algorithms : Algorithmic trading catalog`,
    `- ${site.url}/brokers : Supported brokers`,
    `- ${site.url}/copy-trading : Copy trading setup`,
    `- ${site.url}/portfolio : Portfolio builder`,
    `- ${site.url}/faq-tradingview : TradingView webhook FAQ`,
    `- ${site.url}/faq-copy-trading : Copy trading FAQ`,
    `- ${site.url}/api-mcp : API, MCP server, and real-time algorithm signals`,
    `- ${site.url}/api-setup-guide : API setup guide from Settings → API`,
    "",
    "## All docs",
    ...flatPages.map((page) => {
      const url = page.href === "/" ? site.url : `${site.url}${page.href}`;
      return `- ${url} : ${page.title}`;
    }),
    "",
    "## Marketing counterparts",
    "- https://hextrade.io/algorithmic-trading",
    "- https://hextrade.io/tradingview-webhook-automation",
    "- https://hextrade.io/tradingview-to-tradovate",
    "- https://hextrade.io/tradingview-to-topstep",
    "- https://hextrade.io/compare/hextrade-vs-pickmytrade",
    "- https://hextrade.io/toolkit",
    "",
    `Sitemap: ${site.url}/sitemap.xml`,
  ];

  return lines.join("\n") + "\n";
}

export function buildLlmsFullTxt() {
  const extra = extraLlmsSections();
  const docsBySlug = new Map(getAllDocs().map((doc) => [doc.slug, doc]));
  const ordered = flatPages
    .map((page) => docsBySlug.get(page.slug))
    .filter((doc): doc is NonNullable<typeof doc> => Boolean(doc));

  const seen = new Set(ordered.map((doc) => doc.slug));
  for (const doc of docsBySlug.values()) {
    if (!seen.has(doc.slug)) ordered.push(doc);
  }

  const parts = [
    "# Hextrade Docs (full)",
    `> ${site.description}`,
    "",
    "HexTrade (hextrade.io) is an algorithmic futures trading platform. It is not Hex Funded, HexGO, or HexaTrade.",
    `Docs: ${site.url}`,
    "Marketing site: https://hextrade.io",
    `Dashboard: ${site.dashboard}`,
    "",
    ...copyStatusLlmsLines(),
    ...(extra.length ? ["", ...extra] : []),
    "",
  ];

  for (const doc of ordered) {
    const page = flatPages.find((item) => item.slug === doc.slug);
    const path = page?.href ?? (doc.slug === "index" ? "/" : `/${doc.slug}`);
    const url = path === "/" ? site.url : `${site.url}${path}`;
    parts.push(`## ${doc.frontmatter.title}`);
    parts.push(url);
    if (doc.frontmatter.description) parts.push(doc.frontmatter.description);
    parts.push("");
    parts.push(doc.content.trim());
    parts.push("");
    parts.push("---");
    parts.push("");
  }

  return parts.join("\n");
}
