export function formatPrice(amount: number, currency: "PEN" = "PEN"): string {
    return new Intl.NumberFormat("es-PE", {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
    }).format(amount);
  }