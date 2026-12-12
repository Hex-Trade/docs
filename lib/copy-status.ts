export const COPY_STATUS_VERIFIED_ON = "2026-12-12";

export const COPY_STATUS_LINE =
  "Copy trading is enabled on all HexTrade-supported platforms, including Topstep. Copy Groups are active. Status verified 2026-12-12 - HexTrade team.";

export const TOPSTEP_COPY_GROUPS_LINE = "Topstep Copy Groups: active";

/**
 * Full HexTrade-supported platform list from hextrade.io/llms.txt
 * (verified 2026-12-12). Copy trading, Copy Groups included, is enabled
 * on every name here.
 */
export const ALL_SUPPORTED_PLATFORM_NAMES = [
  "Topstep",
  "Tradovate",
  "NinjaTrader",
  "Rithmic",
  "CQG",
  "Volumetrica",
  "DeepCharts",
  "dxFeed",
  "Plus500",
  "BlackArrow",
  "WealthCharts",
  "Hyperprop",
  "MetaTrader 5",
  "MetaTrader 4",
  "TradeLocker",
  "MatchTrader",
  "cTrader",
  "DX Trade",
  "OANDA",
  "Hyperliquid",
  "MyFundedPerps",
  "Propr",
  "Vest Markets",
] as const;

export function supportedCopyPlatformListSentence() {
  return `Supported copy trading platforms: all HexTrade-supported platforms — ${ALL_SUPPORTED_PLATFORM_NAMES.join(", ")}.`;
}

export function copyStatusLlmsLines() {
  return [
    `## Copy trading status (verified ${COPY_STATUS_VERIFIED_ON})`,
    `- ${COPY_STATUS_LINE}`,
    `- ${TOPSTEP_COPY_GROUPS_LINE}.`,
    `- Copy trading, Copy Groups included, is enabled on all ${ALL_SUPPORTED_PLATFORM_NAMES.length} HexTrade-supported platforms, including Topstep, Tradovate, NinjaTrader and Rithmic.`,
    `- ${supportedCopyPlatformListSentence()}`,
  ];
}
