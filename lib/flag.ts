/**
 * Reusable mapping between currency codes and flag representation.
 * Used for emoji fallback or reference; images use getFlagImageUrl.
 */
export const CURRENCY_FLAGS: Record<string, string> = {
  USD: "🇺🇸",
  INR: "🇮🇳",
  IRR: "🇮🇷",
  US: "🇺🇸",
  IN: "🇮🇳",
  IR: "🇮🇷",
};

/** Flag code for image URL lookup (US, IR, IN). Empty string = unknown currency. */
export type CurrencyFlagCode = "US" | "IR" | "IN" | "";

const CURRENCY_TO_COUNTRY: Record<string, string> = {
  USD: "us",
  US: "us",
  IRR: "ir",
  IR: "ir",
  INR: "in",
  IN: "in",
};

const FLAG_CDN_BASE = "https://flagcdn.com";

/**
 * Get the flag code for a currency from the backend.
 * Returns "US" | "IR" | "IN" for known currencies, "" for unknown/missing.
 * Use with getFlagImageUrl for images, or CURRENCY_FLAGS for emoji.
 */
export function getCurrencyFlagCode(
  currencyCode: string | undefined,
): CurrencyFlagCode {
  if (!currencyCode || typeof currencyCode !== "string") return "";
  const upper = currencyCode.trim().toUpperCase();
  if (upper === "USD" || upper === "US") return "US";
  if (upper === "INR" || upper === "IN") return "IN";
  if (upper === "IRR" || upper === "IR") return "IR";
  return "";
}

export function getFlagImageUrl(code: string, size: number = 80): string {
  if (!code) return "";
  const country = CURRENCY_TO_COUNTRY[code?.toUpperCase()];
  if (!country) return "";
  return `${FLAG_CDN_BASE}/w${size}/${country}.png`;
}
