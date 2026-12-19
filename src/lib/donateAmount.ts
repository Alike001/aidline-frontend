import { config } from './config';
import { formatAmount, parseAmount } from './format';

export const DEFAULT_DONATION = '50';

/** Starts at 50 tokens, or at the exact amount still needed when that is smaller. */
export function initialDonateInput(remaining: bigint, decimals = config.tokenDecimals): string {
  if (remaining <= 0n) return '0';
  const cap = parseAmount(DEFAULT_DONATION, decimals)!;
  const amount = remaining < cap ? remaining : cap;
  return formatAmount(amount, { decimals, symbol: false, maxFraction: decimals }).replace(/,/g, '');
}

/**
 * Hides presets that could never be accepted because they exceed the remaining
 * goal or fall below the campaign's minimum donation.
 */
export function availablePresets(
  presets: readonly string[],
  remaining: bigint,
  decimals = config.tokenDecimals,
  minDonation = 0n,
): string[] {
  return presets.filter((preset) => {
    const amount = parseAmount(preset, decimals);
    return amount !== null && amount <= remaining && amount >= minDonation;
  });
}

/** True when the contract would reject `amount` for being below `minDonation`. */
export function belowMinimum(amount: bigint, minDonation: bigint, remaining: bigint): boolean {
  return minDonation > 0n && amount < minDonation && amount < remaining;
}

/** Formats a fee in basis points as a plain percentage, e.g. 250 -> "2.5". */
export function formatFeePercent(bps: number): string {
  return String(bps / 100);
}
