export type Platform = {
  name: string;
  copyName?: string;
  file: string;
  type: string;
  algorithms: string;
  webhooks: string;
  copy: string;
  platformType: string;
};

export const platforms: Platform[] = [
  { name: "Topstep", file: "topstep.png", type: "Prop firm / Futures", algorithms: "Yes", webhooks: "Yes", copy: "Yes", platformType: "topstep" },
  { name: "Tradovate", file: "tradovate.png", type: "Futures", algorithms: "Yes", webhooks: "Yes", copy: "Yes", platformType: "tradovate" },
  { name: "NinjaTrader", file: "ninjatrader.png", type: "Futures", algorithms: "Yes", webhooks: "Yes", copy: "Yes", platformType: "ninjatrader" },
  { name: "Rithmic", file: "rithmic.png", type: "Futures", algorithms: "Yes", webhooks: "Yes", copy: "Yes", platformType: "rithmic" },
  { name: "TradeLocker", file: "tradelocker.png", type: "Multi-asset / Prop", algorithms: "Yes", webhooks: "Yes", copy: "Yes", platformType: "tradelocker" },
  { name: "Plus500", file: "plus500.png", type: "CFDs / Multi-asset", algorithms: "Yes", webhooks: "Yes", copy: "Yes", platformType: "plus500" },
  { name: "Oanda", file: "oanda.png", type: "Forex & CFDs", algorithms: "Forex only", webhooks: "Yes", copy: "Yes", platformType: "oanda" },
  { name: "Hyperliquid", file: "hyperliquid.png", type: "Crypto perps", algorithms: "Yes", webhooks: "Yes", copy: "Yes", platformType: "hyperliquid" },
  { name: "CQG", file: "cqg.png", type: "Futures & Derivatives", algorithms: "Yes", webhooks: "—", copy: "Yes", platformType: "cqg" },
  { name: "MatchTrader", file: "matchtrader.png", type: "Prop / Forex & CFDs", algorithms: "Yes", webhooks: "Yes", copy: "Yes", platformType: "matchtrader" },
  { name: "Volumetrica", file: "volumetrica.png", type: "Futures / Order-flow", algorithms: "Yes", webhooks: "Yes", copy: "Yes", platformType: "volumetrica" },
  { name: "cTrader", file: "ctrader.png", type: "Forex & CFDs", algorithms: "Yes", webhooks: "—", copy: "Yes", platformType: "ctrader" },
  { name: "MetaTrader 5", file: "metatrader5.png", type: "Multi-asset", algorithms: "Yes", webhooks: "Yes", copy: "Yes", platformType: "mt5" },
  // No dedicated MT4 asset exists; metatrader4.png reuses the MT5 logo.
  { name: "MetaTrader 4", file: "metatrader4.png", type: "Multi-asset", algorithms: "Yes", webhooks: "Yes", copy: "Yes", platformType: "mt4" },
];

export const webhookPlatformOrder = [
  "topstep",
  "tradovate",
  "ninjatrader",
  "rithmic",
  "tradelocker",
  "matchtrader",
  "volumetrica",
  "mt5",
  "mt4",
  "oanda",
  "hyperliquid",
  "plus500",
] as const;

export const copyTradeSlugs = platforms.map((platform) => platform.platformType);

/**
 * Legacy platformType values still accepted from stored configs and webhooks.
 * Map them to the canonical slug so production connections keep working.
 */
export const platformTypeAliases: Record<string, string> = {
  projectx: "topstep",
};

export function canonicalizePlatformType(slug: string) {
  return platformTypeAliases[slug] ?? slug;
}

export const algorithmSlugs = platforms
  .filter((platform) => platform.algorithms === "Yes")
  .map((platform) => platform.platformType);

export function getPlatform(slug: string) {
  const canonical = canonicalizePlatformType(slug);
  return platforms.find((platform) => platform.platformType === canonical);
}

export function getPlatforms(slugs: readonly string[] | undefined) {
  return (slugs ?? [])
    .map((slug) => getPlatform(slug))
    .filter((platform): platform is Platform => Boolean(platform));
}
