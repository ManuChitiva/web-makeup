"use client";

import Image from "next/image";
import Link from "next/link";
import type { Service } from "../data/services";
import { useCart } from "../context/CartContext";
import { whatsappUrlWithText, socialLinks } from "@/lib/social";
import PriceNote from "./PriceNote";
import PriceTable from "./PriceTable";

export default function ProductDetail({ service }: { service: Service }) {
  const { addItem, hasItem } = useCart();
  const selected = hasItem(service.id);
  const message = `Hola, quisiera consultar disponibilidad para ${service.name.toLowerCase()}. ¿Podemos hablar de fecha, detalles y valor?`;

  return (
    <div className="section-container pb-20 pt-8 md:pb-28 md:pt-12">
      <nav className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[var(--foreground)]/55" aria-label="Ruta de navegación">
        <Link href="/" className="hover:text-[var(--accent-rose-deep)]">Inicio</Link>
        <span aria-hidden>/</span>
        <Link href="/servicios" className="hover:text-[var(--accent-rose-deep)]">Servicios</Link>
        <span aria-hidden>/</span>
        <span className="text-[var(--foreground)]">{service.name}</span>
      </nav>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#f0e8df]" data-reveal>
          <Image src={service.imageUrl} alt={service.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center" data-reveal>
          <p className="eyebrow"><span /> {service.category.toUpperCase()}</p>
          <h1 className="display-title mt-5">{service.name}</h1>
          <p className="mt-7 max-w-lg text-base leading-8 text-[#6f625d]">{service.description}</p>
          {service.prices?.length ? (
            <PriceTable prices={service.prices} />
          ) : (
            <PriceNote className="mt-5 max-w-lg" note={service.priceNote} />
          )}
          <p className="mt-3 text-sm text-[#81736d]">Estudio en Villavicencio, Meta.</p>
          <p className="mt-3 text-xs text-[#81736d]">{service.imageCaption ?? "Fotografía de referencia."}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={whatsappUrlWithText(message)} target="_blank" rel="noopener noreferrer" className="button-primary">Consultar este servicio <span aria-hidden>↗</span></a>
            {selected ? (
              <Link href="/carrito" className="button-outline">Ver mi selección <span aria-hidden>→</span></Link>
            ) : (
              <button type="button" className="button-outline" onClick={() => addItem(service.id)}>Agregar a mi selección <span aria-hidden>＋</span></button>
            )}
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-9 gap-y-5">
            <Link href="/servicios" className="text-link">Ver más servicios <span aria-hidden>→</span></Link>
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-link">Ver trabajos reales en Instagram <span aria-hidden>↗</span></a>
          </div>
        </div>
      </div>
      <section className="mt-16 grid gap-8 border-t border-[#ded2c7] pt-12 md:mt-24 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] md:gap-16" aria-labelledby="service-information-title" data-reveal>
        <div>
          <p className="eyebrow"><span /> SOBRE EL SERVICIO</p>
          <h2 id="service-information-title" className="mt-4 font-serif text-3xl leading-tight md:text-4xl">Una propuesta <em className="text-[var(--accent-rose)]">a tu medida.</em></h2>
        </div>
        <div className="space-y-5 text-base leading-8 text-[#6f625d]">
          {service.details.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>
    </div>
  );
}
