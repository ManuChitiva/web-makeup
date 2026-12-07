/**
 * Portafolio: trabajos reales de Camila, no imágenes de referencia.
 *
 * Cómo agregar un trabajo:
 * 1. Guarda la foto en `public/portfolio/` con un nombre corto y sin espacios
 *    (ej. `novia-laura-2026.jpg`). Formato 4:5 (1080 × 1350), máximo 400 KB.
 * 2. Agrega una entrada aquí. La sección aparece sola en la home cuando haya
 *    al menos un trabajo; si está vacía, no se muestra nada.
 * 3. Usa solo fotos con permiso de la clienta (pídelo por WhatsApp y guárdalo).
 *
 * Regla editorial: 1 trabajo = 1 foto que muestre el maquillaje con luz real.
 * Mejor 8 fotos buenas que 30 regulares. El antes/después es el que más vende.
 */
export type PortfolioWork = {
  id: string;
  /** Servicio al que pertenece, para enlazar al detalle. */
  serviceId?: "maquillaje-social" | "novias" | "editorial-fotografia" | "clases-asesoria";
  /** Título corto: "Novia", "Quinceañera", "Editorial". */
  title: string;
  /** Contexto verificable: ciudad, año, tipo de piel o detalle que sume. */
  context: string;
  image: string;
  alt: string;
  /** Opcional: foto del antes para mostrar el cambio. */
  beforeImage?: string;
  beforeAlt?: string;
  /** Opcional: enlace al post original en Instagram. */
  instagramUrl?: string;
};

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  // Ejemplo (descomenta y cambia la ruta cuando tengas la foto):
  // {
  //   id: "novia-laura-2026",
  //   serviceId: "novias",
  //   title: "Novia",
  //   context: "Villavicencio · 2026 · piel mixta, boda de día",
  //   image: "/portfolio/novia-laura-2026.jpg",
  //   alt: "Maquillaje de novia con acabado natural en Villavicencio",
  //   beforeImage: "/portfolio/novia-laura-2026-antes.jpg",
  //   beforeAlt: "Antes del maquillaje de novia",
  // },
];
