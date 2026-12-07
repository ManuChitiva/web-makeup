import type { Service } from "../data/services";
import { formatCOP } from "@/lib/format";

/** Resumen de precios para el bloque de servicios, calculado desde el catálogo. */
export default function PriceSummary({ services, className = "" }: { services: Service[]; className?: string }) {
  const novias = services.find((service) => service.id === "novias")?.priceFrom;
  const quinceaneras = services.find((service) => service.id === "quinceaneras")?.priceFrom;
  const social = services.find((service) => service.id === "maquillaje-social")?.priceFrom;
  const parts = [
    novias ? `Novias desde ${formatCOP(novias)}` : null,
    quinceaneras ? `Quinceañeras desde ${formatCOP(quinceaneras)}` : null,
    social ? `Social desde ${formatCOP(social)}` : null,
  ].filter(Boolean);

  if (parts.length === 0) return null;

  return (
    <p className={`text-sm leading-7 text-[#81736d] ${className}`}>
      {parts.join(" · ")}. Precios en pesos colombianos, con opción de maquillaje y peinado.
    </p>
  );
}
