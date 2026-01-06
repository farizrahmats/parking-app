import { PricingRule } from "./types";

export function calculateCost(
  rule: PricingRule,
  hours: number
): number {
  if (rule.type === "FLAT") {
    return rule.rate;
  }
  return rule.rate * Math.max(1, hours);
}

export function formatPrice(rule: PricingRule) {
  if (!rule || typeof rule.rate !== "number") {
    return "-";
  }

  const price = `Rp ${rule.rate.toLocaleString("id-ID")}`;
  return rule.type === "PER_HOUR" ? `${price} / jam` : `${price} (flat)`;
}
