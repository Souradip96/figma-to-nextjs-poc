// Client-safe helpers (no API key, no server-only code).

export function formatPrice(currency: string, value: number): string {
  return `${currency}${value.toLocaleString("en-CA", {
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}
