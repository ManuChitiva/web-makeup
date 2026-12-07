import { socialLinks, whatsappUrlWithText } from "@/lib/social";

const priceMessage = "Hola, quisiera saber el valor del maquillaje. ¿Me cuentas según la fecha y el servicio que tengo en mente?";

/**
 * Nota de precio mientras no hay tarifa pública.
 * Cuando exista lista de precios, se cambia este componente por la tabla
 * (o por un "desde $" por servicio) y el resto del sitio queda igual.
 */
export default function PriceNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm leading-7 text-[#81736d] ${className}`}>
      <span className="font-semibold text-[var(--accent-rose-deep)]">Valor a consultar.</span>{" "}
      Depende de la fecha, el lugar y los detalles de tu cita. Escríbenos por{" "}
      <a
        href={whatsappUrlWithText(priceMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-[#c9b3a6] underline-offset-4 transition-colors hover:text-[var(--accent-rose-deep)]"
      >
        WhatsApp
      </a>{" "}
      o por{" "}
      <a
        href={socialLinks.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-[#c9b3a6] underline-offset-4 transition-colors hover:text-[var(--accent-rose-deep)]"
      >
        Instagram
      </a>{" "}
      y te lo confirmamos con gusto.
    </p>
  );
}
