import type { Localized } from '../config/types';

export type Faq = { q: string; a: string };
export type FaqGroup = { title: string; items: Faq[] };

/** Shown on the homepage (first 6) and the FAQ page (all groups). */
export const faqGroups: Localized<FaqGroup[]> = {
  en: [
    {
      title: 'Safety and quality',
      items: [
        { q: 'Is it safe to have dental treatment in Mexico?', a: 'Quality varies, as it does anywhere. Look for dentists who share their qualifications and professional licence, explain their plan in writing and use recognized implant and material brands. We encourage you to ask us about all three.' },
        { q: 'Who will treat me?', a: 'Your treatment is carried out by the dentist named in your plan. Their qualifications and professional licence number are listed on their profile.' },
        { q: 'What if I have a problem after I get home?', a: 'Contact your coordinator first. We will review the issue with your dentist and agree on next steps, which may include a video review, guidance from a local dentist or a return visit.' },
      ],
    },
    {
      title: 'Costs and payment',
      items: [
        { q: 'How much will my treatment cost?', a: 'It depends on your diagnosis. After your consultation you receive an itemized estimate in USD, so you can compare it with quotes at home before booking anything.' },
        { q: 'Can I use my dental insurance?', a: 'Some U.S. and Canadian plans reimburse treatment abroad. We provide itemized receipts you can submit; check your coverage with your insurer before you travel.' },
        { q: 'Which payment methods do you accept?', a: '[Payment methods accepted by the clinic, to be confirmed.]' },
      ],
    },
    {
      title: 'Planning your visit',
      items: [
        { q: 'How many trips will I need?', a: 'Crowns and veneers usually need one visit. Implant treatment typically needs two, separated by a healing period of several months. Your plan will confirm this.' },
        { q: 'Will my dentist speak English?', a: 'Yes. Your dentist and coordinator communicate in English throughout, and every document is provided in English.' },
        { q: 'Do I need to send X-rays before I travel?', a: 'Not to request a consultation. If your dentist needs recent images to plan your case, your coordinator will explain how to share them through a secure channel. Please do not send medical records through the website form.' },
        { q: 'Where should I stay?', a: 'We share a list of hotels and rentals within walking distance of the clinic. Many patients prefer somewhere quiet with a kitchen or room service for recovery days.' },
      ],
    },
  ],
  es: [
    {
      title: 'Seguridad y calidad',
      items: [
        { q: '¿Es seguro atenderse los dientes en México?', a: 'La calidad varía, como en cualquier lugar. Busca dentistas que compartan su formación y cédula profesional, que expliquen su plan por escrito y que usen marcas reconocidas de implantes y materiales. Pregúntanos por las tres cosas.' },
        { q: '¿Quién me va a atender?', a: 'Tu tratamiento lo realiza el dentista que aparece en tu plan. Su formación y su cédula profesional están en su perfil.' },
        { q: '¿Qué pasa si tengo un problema al volver a casa?', a: 'Contacta primero a tu coordinador. Revisaremos el caso con tu dentista y acordaremos los siguientes pasos, que pueden incluir una revisión por videollamada, orientación de un dentista local o una nueva visita.' },
      ],
    },
    {
      title: 'Costos y pagos',
      items: [
        { q: '¿Cuánto costará mi tratamiento?', a: 'Depende de tu diagnóstico. Después de la consulta recibes un presupuesto desglosado para compararlo con otras opciones antes de reservar.' },
        { q: '¿Puedo usar mi seguro dental?', a: 'Algunas aseguradoras reembolsan tratamientos realizados en otra ciudad o país. Te entregamos recibos y factura desglosados; confirma tu cobertura con tu aseguradora antes de viajar.' },
        { q: '¿Qué formas de pago aceptan?', a: '[Formas de pago que acepta la clínica, por confirmar.]' },
      ],
    },
    {
      title: 'Planea tu visita',
      items: [
        { q: '¿Cuántos viajes voy a necesitar?', a: 'Las coronas y carillas suelen requerir una visita. Los implantes normalmente requieren dos, con varios meses de cicatrización entre ambas. Tu plan lo confirma.' },
        { q: '¿Me atienden en español e inglés?', a: 'Sí. Tu dentista y tu coordinador te atienden en el idioma que prefieras, y todos los documentos están disponibles en ambos.' },
        { q: '¿Tengo que enviar radiografías antes de viajar?', a: 'No para solicitar una consulta. Si tu dentista necesita imágenes recientes para planear tu caso, tu coordinador te explicará cómo compartirlas por un canal seguro. Por favor no envíes expedientes por el formulario del sitio.' },
        { q: '¿Dónde me conviene hospedarme?', a: 'Te compartimos opciones de hoteles y rentas a poca distancia de la clínica. Muchos pacientes prefieren un lugar tranquilo con cocina o servicio a la habitación para los días de recuperación.' },
      ],
    },
  ],
};

export const homeFaqs = (locale: 'en' | 'es'): Faq[] => {
  const all = faqGroups[locale].flatMap((g) => g.items);
  const pick = [0, 3, 6, 7, 2, 4];
  return pick.map((i) => all[i]);
};
