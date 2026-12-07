"use client";

import Link from "next/link";
import type { Service } from "../data/services";
import { socialLinks } from "@/lib/social";
import ProductCard from "./ProductCard";
import PriceNote from "./PriceNote";

type ProductsSectionProps = { services: Service[] };

export default function ProductsSection({ services }: ProductsSectionProps) {
  return (
    <section
      id="servicios"
      className="products-editorial scroll-mt-24"
    >
      <div className="section-container">
        <div className="section-heading-row" data-reveal>
          <div>
            <p className="eyebrow"><span /> NUESTROS SERVICIOS</p>
            <h2 className="display-title">Un look para <em>cada momento.</em></h2>
          </div>
          <p className="section-intro">
            Descubre nuestros servicios de maquillaje en Villavicencio, Meta, y encuentra el look que mejor acompaña tu ocasión.
          </p>
        </div>

        <div className="products-editorial__grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 md:gap-x-6 md:gap-y-10">
          {services.length === 0 ? (
            <p className="col-span-full text-center text-sm text-[var(--foreground)]/70">
              Pronto encontrarás aquí nuestros servicios.
            </p>
          ) : (
            services.map((service) => (
              <ProductCard key={service.id} service={service} />
            ))
          )}
        </div>

        <div className="mt-12 flex justify-center" data-reveal>
          <Link
            href="/servicios"
            className="button-outline"
          >
            Ver todos los servicios <span aria-hidden>↗</span>
          </Link>
        </div>
        <div className="mt-8 flex flex-col items-center gap-3 text-center" data-reveal>
          <PriceNote className="max-w-xl" />
          <p className="text-xs text-[#81736d]">
            Las imágenes de arriba son de referencia.{" "}
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-colors hover:text-[var(--accent-rose-deep)]"
            >
              Mira trabajos reales en Instagram ↗
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
