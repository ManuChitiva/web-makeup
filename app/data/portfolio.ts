/**
 * Portafolio: trabajos reales de Camila, no imágenes de referencia.
 *
 * Cómo agregar un trabajo:
 * 1. Guarda la foto en `public/portfolio/` con un nombre corto y sin espacios.
 *    Formato 4:5 (1080 × 1350), máximo 400 KB.
 * 2. Agrega una entrada aquí. La sección aparece sola en la home cuando hay
 *    al menos un trabajo; si está vacía, no se muestra nada.
 * 3. Usa solo fotos con permiso de la clienta (pídelo por WhatsApp y guárdalo).
 *
 * Regla editorial: 1 trabajo = 1 foto que muestre el maquillaje con luz real.
 * Mejor 8 fotos buenas que 30 regulares. El antes/después es el que más vende.
 */
export type PortfolioWork = {
  id: string;
  /** Servicio al que pertenece, para enlazar al detalle. */
  serviceId?: "maquillaje-social" | "novias" | "quinceaneras" | "editorial-fotografia" | "clases-asesoria";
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
  {
    id: "social-luminoso",
    serviceId: "maquillaje-social",
    title: "Look social",
    context: "Villavicencio · acabado luminoso, piel mixta",
    image: "/portfolio/social-luminoso.jpg",
    alt: "Maquillaje social con acabado luminoso en Villavicencio",
  },
  {
    id: "social-natural",
    serviceId: "maquillaje-social",
    title: "Look social",
    context: "Villavicencio · piel natural y cejas definidas",
    image: "/portfolio/social-natural.jpg",
    alt: "Maquillaje social natural con cejas definidas en Villavicencio",
  },
  {
    id: "ojos-dorado",
    serviceId: "maquillaje-social",
    title: "Detalle de ojos",
    context: "Villavicencio · sombra dorada y piel con glow",
    image: "/portfolio/ojos-dorado.jpg",
    alt: "Detalle de ojos con sombra dorada sobre piel con glow",
  },
  {
    id: "social-ondas",
    serviceId: "maquillaje-social",
    title: "Evento",
    context: "Villavicencio · ondas y maquillaje luminoso",
    image: "/portfolio/social-ondas.jpg",
    alt: "Maquillaje para evento con ondas y acabado luminoso",
  },
  {
    id: "social-blanco",
    serviceId: "maquillaje-social",
    title: "Look social",
    context: "Villavicencio · acabado natural para evento de día",
    image: "/portfolio/social-blanco.jpg",
    alt: "Maquillaje social de acabado natural para evento de día",
  },
  {
    id: "evento-sequin",
    serviceId: "maquillaje-social",
    title: "Evento de gala",
    context: "Villavicencio · recogido y maquillaje con glitter",
    image: "/portfolio/evento-sequin.jpg",
    alt: "Maquillaje para evento de gala con recogido y glitter",
  },
  {
    id: "facepaint-calaveras",
    serviceId: "editorial-fotografia",
    title: "Maquillaje artístico",
    context: "Villavicencio · sesión de fotos temática",
    image: "/portfolio/facepaint-calaveras.jpg",
    alt: "Maquillaje artístico de calavera para sesión de fotos",
  },
];
