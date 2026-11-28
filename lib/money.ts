/**
 * Single currency formatter for every mock amount (spec §6.4 note).
 * Currency and locale come from siteSettings (default INR / en-IN).
 */
export type MoneyFormat = { currency: string; locale: string };

export const DEFAULT_MONEY: MoneyFormat = { currency: "INR", locale: "en-IN" };

export function formatMoney(
  amount: number,
  { currency, locale }: MoneyFormat = DEFAULT_MONEY,
  style: "standard" | "compact" | "whole" = "standard",
) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    notation: style === "compact" ? "compact" : "standard",
    minimumFractionDigits: style === "standard" ? 2 : 0,
    maximumFractionDigits: style === "standard" ? 2 : style === "compact" ? 1 : 0,
  }).format(amount);
}

const TOKEN = /\{money:(-?[\d.]+)(?:\|(compact|whole))?\}/g;

/** Replaces `{money:48200|compact}`-style tokens in CMS/seed strings. */
export function formatTokens(text: string, money: MoneyFormat = DEFAULT_MONEY) {
  return text.replace(TOKEN, (_, n: string, style?: "compact" | "whole") => formatMoney(Number(n), money, style));
}
