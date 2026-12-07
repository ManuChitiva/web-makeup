/** Formatea pesos colombianos sin decimales: 250000 -> "$250.000". */
export function formatCOP(amount: number): string {
  try {
    return `$${Math.round(amount).toLocaleString("es-CO")}`;
  } catch {
    return `$${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
  }
}
