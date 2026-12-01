export const BUSINESS_INFO = {
  name: 'NARCISA',
  subtitle: 'Peluquería & Estética',
  tagline: 'Centro de estética integral',
  manifesto: 'El lugar donde la belleza y el bienestar se encuentran.',
  address: 'San Nicolás 745',
  city: 'Pergamino, Buenos Aires',
  phoneDisplay: '2477-591872',
  whatsappNumber: '5492477591872',
  instagramHandle: '@narcisa.pergamino',
  instagramUrl: 'https://www.instagram.com/narcisa.pergamino/',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=San+Nicol%C3%A1s+745,+Pergamino,+Buenos+Aires',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=San+Nicol%C3%A1s+745,+Pergamino,+Buenos+Aires&output=embed',
};

export function buildWhatsAppLink(customMessage) {
  const text =
    customMessage ||
    'Hola Narcisa, quisiera consultar disponibilidad para reservar un turno.';
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const SERVICE_CHAPTERS = [
  {
    id: 'capilar',
    number: '01',
    title: 'Peluquería & Salud Capilar',
    subtitle: 'Diagnóstico, corte, estilismo y recuperación profunda del cuero cabelludo.',
    image:
      'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Estilismo y cuidado capilar en Narcisa Pergamino',
    items: [
      {
        name: 'Peluquería',
        detail: 'Corte, asesoramiento de imagen, nutrición y estilismo integral en salón.',
        tag: 'Salón',
      },
      {
        name: 'Higiene capilar',
        detail: 'Limpieza profunda del cuero cabelludo para equilibrar y oxigenar la fibra.',
        tag: 'Salud Capilar',
      },
      {
        name: 'Tratamientos para caída de cabello',
        detail: 'Protocolos específicos de fortalecimiento folicular y prevención de caída.',
        tag: 'Tratamiento',
      },
    ],
  },
  {
    id: 'mirada-facial',
    number: '02',
    title: 'Mirada & SPA Facial',
    subtitle: 'Diseño de expresión natural y renovación cutánea de alta precisión.',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'SPA facial y diseño de mirada en Narcisa',
    items: [
      {
        name: 'SPA facial',
        detail: 'Higiene profunda, hidratación, descongestión y renovación luminosa del rostro.',
        tag: 'Facial',
      },
      {
        name: 'Extensiones de pestañas PXP',
        detail: 'Aplicación pelo por pelo diseñada según la curvatura y densidad de tu mirada.',
        tag: 'Mirada',
      },
      {
        name: 'Lifting de pestañas',
        detail: 'Elevación y curvatura natural desde la raíz sin necesidad de mantenimiento diario.',
        tag: 'Mirada',
      },
      {
        name: 'Laminado y/o tintura de cejas',
        detail: 'Dirección, fijación y definición cromática para enmarcar el rostro.',
        tag: 'Cejas',
      },
    ],
  },
  {
    id: 'corporal',
    number: '03',
    title: 'Estética Corporal & Aparatología',
    subtitle: 'Tecnología estética y técnicas manuales enfocadas en bienestar y remodelación.',
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Masajes y estética corporal en San Nicolás 745',
    items: [
      {
        name: 'Depilación con luz pulsada',
        detail: 'Tecnología de fotodepilación progresiva segura y efectiva por zonas.',
        tag: 'Aparatología',
      },
      {
        name: 'Depilación tradicional',
        detail: 'Técnica clásica precisa con cuidado dermatológico post-sesión.',
        tag: 'Clásico',
      },
      {
        name: 'Ondas rusas',
        detail: 'Electroestimulación muscular localizada para tonificación y firmeza.',
        tag: 'Aparatología',
      },
      {
        name: 'Yesoterapia por zona',
        detail: 'Tratamiento modelador localizado con acción tensora y reductora.',
        tag: 'Modelador',
      },
      {
        name: 'Masajes con distintas técnicas',
        detail: 'Sesiones descontracturantes, relajantes o circulatorias adaptadas a tu cuerpo.',
        tag: 'Bienestar',
      },
    ],
  },
  {
    id: 'manos-eventos',
    number: '04',
    title: 'Manos & Eventos Especiales',
    subtitle: 'Preparación completa para ocasiones únicas, en nuestro espacio o donde estés.',
    image:
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Maquillaje y peinado profesional para eventos',
    items: [
      {
        name: 'Maquillaje y peinado',
        detail: 'Diseño completo para eventos sociales, novias y producciones.',
        tag: 'Salón o Domicilio',
        hasModalitySelector: true,
      },
      {
        name: 'Manicuría tradicional',
        detail: 'Cuidado integral de cutículas, limado estructural y esmaltado prolijo.',
        tag: 'Manos',
      },
    ],
  },
];