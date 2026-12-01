// Talleres de la Escuela de Danza y Arte Colores de Mi Tierra.
// Solo se muestran fechas, horarios, lugares y precios confirmados.

export const workshops = [
  {
    id: "tango",
    title: "Taller intensivo de Tango",
    category: "Danza argentina",

    description:
      "Una experiencia para descubrir la conexión en pareja, la musicalidad y la expresión del tango argentino.",

    image: "/images/workshops/tango.png",
    imageAlt: "Pareja bailando tango argentino",

    status: "Inscripciones abiertas",
    statusType: "open",

    quickInfo: "Con Erika Claros & Pablo Lavadenz",

    detailsIntro:
      "Tres horas de aprendizaje y práctica, abiertas al público general.",

    date: "Sábado 12 de diciembre de 2026",
    time: "15:30 a 18:30",
    duration: "3 horas",
    venue: "Paccieri entre Lanza y Antezana (acera sud)",
    audience: "Abierto al público general",

    instructors: "Erika Claros & Pablo Lavadenz",

    prices: [
      { label: "Individual", amount: "Bs 65" },
      { label: "En pareja", amount: "Bs 120" }
    ],

    whatsappMessage:
      "Hola, quisiera información e inscribirme al Taller intensivo de Tango del sábado 12 de diciembre. ¿Me pueden ayudar con la reserva?",

    ctaLabel: "Consultar por WhatsApp"
  },

  {
    id: "chamame",
    title: "Chamamé",
    category: "Folklore argentino",

    description:
      "Descubre el ritmo y la expresión del litoral argentino a través de una danza llena de tradición.",

    image: "/images/workshops/chamame.jpg",
    imageAlt: "Presentación de danza folklórica argentina",

    status: "Próximamente",
    statusType: "soon",

    quickInfo: "Próximamente anunciaremos los detalles.",

    detailsMessage:
      "Estamos preparando este taller. La fecha, el horario, el lugar y el costo se anunciarán próximamente.",

    whatsappMessage:
      "Hola, quisiera recibir información cuando se habiliten las inscripciones para el taller de Chamamé.",

    ctaLabel: "Consultar por WhatsApp"
  },

  {
    id: "samba",
    title: "Samba",
    category: "Danza brasileña",

    description:
      "Explora la energía, el ritmo y la coordinación de una danza llena de movimiento y expresión.",

    image: "/images/workshops/samba.jpg",
    imageAlt: "Presentación de danza y movimiento",

    status: "Próximamente",
    statusType: "soon",

    quickInfo: "Próximamente anunciaremos los detalles.",

    detailsMessage:
      "Estamos preparando este taller. La fecha, el horario, el lugar y el costo se anunciarán próximamente.",

    whatsappMessage:
      "Hola, quisiera recibir información cuando se habiliten las inscripciones para el taller de Samba.",

    ctaLabel: "Consultar por WhatsApp"
  },

  {
    id: "vacacionales",
    title: "Cursos vacacionales",
    category: "Formación artística",

    description:
      "Una oportunidad para aprender, desarrollar habilidades y disfrutar de diferentes expresiones de la danza.",

    image: "/images/workshops/academy.jpg",
    imageAlt: "Grupo de estudiantes en una actividad de danza",

    status: "Próximamente",
    statusType: "soon",

    quickInfo: "Nuevos cursos en preparación.",

    detailsMessage:
      "Próximamente compartiremos las disciplinas disponibles, edades, horarios, fechas y modalidades de inscripción.",

    whatsappMessage:
      "Hola, quisiera recibir información sobre los próximos cursos vacacionales de Colores de Mi Tierra.",

    ctaLabel: "Consultar por WhatsApp"
  }
];