import type { ServicePrice } from "../data/services";
import { formatCOP } from "@/lib/format";

export default function PriceTable({ prices }: { prices: ServicePrice[] }) {
  return (
    <div className="mt-7 max-w-lg">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-rose)]">Valores</p>
      <ul className="mt-3 border-t border-[#e4d8cd]">
        {prices.map((price) => (
          <li key={price.label} className="flex items-baseline justify-between gap-6 border-b border-[#e4d8cd] py-3.5">
            <div>
              <p className="text-sm font-medium text-[var(--foreground)]">
                {price.label}
                {price.featured && (
                  <span className="ml-2 align-middle text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-rose-deep)]">
                    Más pedido
                  </span>
                )}
              </p>
              {price.detail && <p className="mt-1 text-xs leading-5 text-[#81736d]">{price.detail}</p>}
            </div>
            <p className="whitespace-nowrap font-serif text-xl text-[var(--accent-rose-deep)]">{formatCOP(price.amount)}</p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-5 text-[#81736d]">
        Precios en pesos colombianos. Cada opción indica qué incluye.
      </p>
    </div>
  );
}
