const php = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

/** 2450 → "₱2,450" */
export function formatPHP(pesos: number): string {
  return php.format(pesos);
}
