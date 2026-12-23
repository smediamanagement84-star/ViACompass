import { CurrencyCode, ExchangeRates } from '../types/counselling';

export function convertToNPR(
  amount: number,
  currency: CurrencyCode,
  rates: ExchangeRates
): number {
  return Math.round(amount * (rates[currency] || 1));
}

export function formatNPRLakhs(amountNPR: number): string {
  const lakhs = amountNPR / 100000;
  if (lakhs >= 100) {
    return `Nepalese Rupees (NRS) ${(lakhs / 100).toFixed(2)} Crore`;
  }
  return `Nepalese Rupees (NRS) ${lakhs.toFixed(1)} Lakh`;
}
