import Image from "next/image";
import Link from "next/link";
import { PORTFOLIO_WORKS } from "../data/portfolio";
import { socialLinks } from "@/lib/social";

export default function PortfolioSection() {
  if (PORTFOLIO_WORKS.length === 0) return null;

  return (
    <section id="trabajos" className="scroll-mt-24 bg-[#f7f4ef] py-24 md:py-28" aria-labelledby="portfolio-title">
      <div className="section-container">
        <div className="section-heading-row" data-reveal>
          <div>
            <p className="eyebrow"><span /> PORTAFOLIO</p>
            <h2 id="portfolio-title" className="display-title">Trabajo real, <em>no referencias.</em></h2>
          </div>
          <p className="section-intro">
            Clientas reales de Villavicencio: bodas, grados, quinceaños y sesiones.
            Cada foto es un maquillaje que se entregó y se vivió.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_WORKS.map((work) => {
            const href = work.serviceId ? `/servicios/${work.serviceId}` : socialLinks.instagram;
            const isExternal = !work.serviceId;
            return (
              <li key={work.id} data-reveal>
                <Link
                  href={href}
                  {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group block"
                >
                  <div className="grid grid-cols-1 gap-2">
                    {work.beforeImage && (
                      <div className="relative aspect-[4/5] overflow-hidden bg-[#f0e8df]">
                        <Image
                          src={work.beforeImage}
                          alt={work.beforeAlt ?? `Antes: ${work.alt}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover"
                        />
                        <span className="absolute left-3 top-3 bg-white/85 px-2 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#5d4a45]">ANTES</span>
                      </div>
                    )}
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#f0e8df]">
                      <Image
                        src={work.image}
                        alt={work.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      {work.beforeImage && (
                        <span className="absolute left-3 top-3 bg-white/85 px-2 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#5d4a45]">DESPUÉS</span>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4 border-t border-[#ded2c7] pt-3">
                    <div>
                      <p className="text-sm font-semibold text-[var(--foreground)]">{work.title}</p>
                      <p className="mt-1 text-xs leading-5 text-[#81736d]">{work.context}</p>
                    </div>
                    <span aria-hidden className="mt-1 text-xs text-[var(--accent-rose-deep)] transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-[#ded2c7] pt-8" data-reveal>
          <p className="text-xs leading-6 text-[#81736d]">Fotos de clientas, publicadas con su permiso.</p>
          <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-link">
            Ver más trabajos en Instagram <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
