/** Servicios mostrados en el catálogo. Los valores están en pesos colombianos (COP). */
export type ServicePrice = {
  /** Qué incluye el paquete, en pocas palabras. */
  label: string;
  /** Aclaración corta: técnica, sesión adicional, etc. */
  detail?: string;
  /** Valor en pesos colombianos, sin decimales. */
  amount: number;
  /** Marca el paquete que más se vende. */
  featured?: boolean;
};

export type Service = {
  id: string;
  name: string;
  category: string;
  description: string;
  details: string[];
  seoTitle: string;
  seoDescription: string;
  imageUrl: string;
  imageAlt: string;
  /**
   * Pie de foto. Déjalo vacío mientras la imagen sea de referencia y cámbialo
   * por "Trabajo de Camila Palacios" en cuanto subas una foto real del servicio.
   */
  imageCaption?: string;
  /** Precio más bajo del servicio, para mostrar "Desde" en la tarjeta. */
  priceFrom?: number;
  /** Paquetes con valor fijo. Si no hay, el servicio se cotiza por WhatsApp. */
  prices?: ServicePrice[];
  /** Aclaración para los servicios que se cotizan según el proyecto. */
  priceNote?: string;
};

export const CATALOG_SERVICES: Service[] = [
  {
    id: "novias",
    name: "Maquillaje para novias",
    category: "Tu día especial",
    description: "Maquillaje y peinado para tu boda, pensados para que te veas como tú y aguanten la celebración, las fotos y el clima de Villavicencio.",
    details: [
      "Elige el paquete según lo que necesites: maquillaje y peinado, la versión blindada de larga duración, o el paquete completo con prueba de novia para definir el look con calma antes del día.",
      "Cuéntame la fecha, el lugar y el horario de tu boda para separar el cupo. Atendemos novias en Villavicencio, Meta.",
    ],
    seoTitle: "Maquillaje para novias en Villavicencio, Meta",
    seoDescription: "Maquillaje y peinado para novias en Villavicencio, Meta desde $400.000. Paquetes con maquillaje blindado y prueba de novia. Consulta disponibilidad.",
    imageUrl: "/portfolio/ojos-dorado.jpg",
    imageAlt: "Detalle de maquillaje con sombra dorada para novia",
    imageCaption: "Trabajo de Camila Palacios · detalle de maquillaje.",
    priceFrom: 400000,
    prices: [
      { label: "Maquillaje y peinado", detail: "El look del día de la boda.", amount: 400000 },
      { label: "Maquillaje blindado y peinado", detail: "Acabado de larga duración para calor, lágrimas y fotos.", amount: 450000 },
      { label: "Maquillaje, peinado y prueba de novia", detail: "Incluye la prueba previa para definir el look.", amount: 550000, featured: true },
    ],
  },
  {
    id: "quinceaneras",
    name: "Maquillaje para quinceañeras",
    category: "Quince años",
    description: "Maquillaje y peinado para tus quince: un look que se sienta tuyo y se mantenga bonito durante la fiesta, las fotos y el baile.",
    details: [
      "Incluye maquillaje y peinado. Si tienes sesión prequince, el paquete con prequince cubre también ese día.",
      "Cuéntanos la fecha, el lugar y cómo será el vestido para ajustar el look. Atendemos quinceañeras en Villavicencio, Meta.",
    ],
    seoTitle: "Maquillaje y peinado para quinceañeras en Villavicencio",
    seoDescription: "Maquillaje y peinado para quinceañeras en Villavicencio, Meta desde $250.000, con opción de prequince. Consulta disponibilidad con Camila Palacios.",
    imageUrl: "/portfolio/social-naranja.jpg",
    imageAlt: "Maquillaje para quinceañera con acabado natural en Villavicencio",
    imageCaption: "Trabajo de Camila Palacios · clienta del estudio.",
    priceFrom: 250000,
    prices: [
      { label: "Maquillaje y peinado", detail: "Para el día de la celebración.", amount: 250000 },
      { label: "Con prequince", detail: "Incluye la sesión prequince además del día del evento.", amount: 350000, featured: true },
    ],
  },
  {
    id: "maquillaje-social",
    name: "Maquillaje social",
    category: "Eventos y ocasiones",
    description: "Un look a tu medida para celebraciones, grados, eventos y momentos que quieres recordar. Definimos juntas el acabado que mejor expresa tu estilo.",
    details: [
      "Ideal para celebraciones, graduaciones y otras ocasiones especiales. Cuéntame cómo será tu evento y qué estilo te gustaría llevar para crear una propuesta que se sienta tuya.",
      "Al consultar, comparte la fecha y cualquier idea o referencia que tengas. Así podremos conversar sobre disponibilidad y el valor del servicio en Villavicencio.",
    ],
    seoTitle: "Maquillaje social en Villavicencio, Meta",
    seoDescription: "Maquillaje social para eventos y celebraciones en Villavicencio, Meta. Conoce el servicio de Camila Palacios Makeup Studio y consulta tu fecha por WhatsApp.",
    imageUrl: "/portfolio/social-luminoso.jpg",
    imageAlt: "Maquillaje social con acabado luminoso en Villavicencio",
    imageCaption: "Trabajo de Camila Palacios · clienta del estudio.",
    priceFrom: 120000,
    prices: [
      { label: "Maquillaje social", detail: "Solo maquillaje, para tu evento o celebración.", amount: 120000 },
      { label: "Maquillaje social y peinado", detail: "Maquillaje y peinado listos para la ocasión.", amount: 200000, featured: true },
    ],
  },
  {
    id: "editorial-fotografia",
    name: "Editorial y fotografía",
    category: "Imagen y contenido",
    description: "Maquillaje pensado para sesiones de fotos, campañas y proyectos creativos. Una propuesta visual que acompaña la idea y destaca frente a la cámara.",
    details: [
      "Cada producción tiene una intención visual. Comparte el concepto, las referencias y el tipo de imágenes que deseas crear para pensar un maquillaje coherente con el proyecto.",
      "Para consultar una sesión editorial o fotográfica en Villavicencio, envíanos la fecha y los detalles de la producción. Coordinaremos disponibilidad y alcance del servicio.",
    ],
    seoTitle: "Maquillaje editorial y fotografía en Villavicencio",
    seoDescription: "Maquillaje editorial para fotografía, campañas y contenido en Villavicencio, Meta. Consulta tu proyecto con Camila Palacios Makeup Studio.",
    imageUrl: "/portfolio/facepaint-calaveras.jpg",
    imageAlt: "Maquillaje artístico para sesión de fotos en Villavicencio",
    imageCaption: "Trabajo de Camila Palacios · sesión de fotos.",
    priceNote: "Se cotiza según el proyecto, la cantidad de looks y la duración de la sesión.",
  },
  {
    id: "clases-asesoria",
    name: "Clases y asesoría",
    category: "Aprende a tu ritmo",
    description: "Aprende técnicas de automaquillaje y descubre cómo adaptar tu rutina a tu piel y a tu estilo, con acompañamiento cercano y práctico.",
    details: [
      "Las clases y asesorías son un espacio para conversar sobre tu rutina, tus dudas y los looks que te gustaría aprender a crear. La idea es encontrar técnicas que puedas adaptar a tu día a día.",
      "Cuéntanos qué te interesa aprender y consulta las opciones disponibles en Villavicencio, Meta. Te responderemos para coordinar los detalles.",
    ],
    seoTitle: "Clases de automaquillaje en Villavicencio, Meta",
    seoDescription: "Clases y asesorías de automaquillaje en Villavicencio, Meta. Aprende técnicas para tu rutina y consulta opciones con Camila Palacios Makeup Studio.",
    imageUrl: "/services/automaquillaje.jpg",
    imageAlt: "Mujer maquillándose frente a un espejo",
    priceNote: "El valor depende del formato: clase individual o grupal.",
  },
];
