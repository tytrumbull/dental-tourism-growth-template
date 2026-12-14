import type { Localized } from '../config/types';

type Section = { h: string; p: string[]; list?: string[] };
type Guide = { label: string; title: string; description: string; h1: string; lede: string; sections: Section[] };

/** Long-form guide copy. General information only; no statistics or claims that need sources. */
export const guides: Record<'dental-tourism' | 'plan-trip', Localized<Guide>> = {
  'dental-tourism': {
    en: {
      label: 'Dental tourism in Mexico',
      title: 'Dental Tourism in Mexico: A Practical Guide',
      description: 'An honest guide to dental tourism in Mexico for U.S. and Canadian patients: why people travel, how to choose a clinic, questions to ask and when to stay home.',
      h1: 'Dental tourism in Mexico: an honest guide.',
      lede: 'Travelling for dental care can make sense, and it can also go wrong. This guide explains how to tell the difference.',
      sections: [
        { h: 'Why patients travel to Mexico', p: ['The main reason is cost. Fees for restorative treatment in Mexico are often considerably lower than in the United States or Canada, while many clinics use the same implant systems and materials.', 'Proximity matters too. Cancún has direct flights from many North American cities, so a treatment trip can fit into a week.'] },
        { h: 'How to choose a clinic', p: ['A good clinic should be comfortable answering detailed questions before you commit. Ask for:'], list: ['The name, qualifications and professional licence number (cédula profesional) of the dentist who will treat you', 'A written treatment plan with every procedure listed', 'An itemized estimate, including what is not included', 'The brand of implant or material being used', 'What happens if something needs attention after you return home'] },
        { h: 'Checking a dentist’s licence', p: ['In Mexico, professional licences are registered with the Secretaría de Educación Pública. You can search a dentist’s name in the national professional register to confirm their cédula and the degree it covers.'] },
        { h: 'When treatment at home may be better', p: ['Dental tourism is not right for everyone. Complex medical conditions, treatment that needs many short visits, or a strong existing relationship with your dentist can all be good reasons to stay local. A responsible clinic will say so.'] },
        { h: 'Planning around healing time', p: ['Some treatments, especially implants, need months of healing between stages. That usually means two trips. Plan your budget and calendar for both before starting.'] },
      ],
    },
    es: {
      label: 'Turismo dental en México',
      title: 'Turismo dental en México: guía práctica',
      description: 'Una guía honesta sobre turismo dental en México: por qué viajan los pacientes, cómo elegir una clínica, qué preguntar y cuándo conviene atenderse cerca de casa.',
      h1: 'Turismo dental en México: una guía honesta.',
      lede: 'Viajar para atenderse los dientes puede tener mucho sentido, y también puede salir mal. Esta guía te ayuda a distinguir la diferencia.',
      sections: [
        { h: 'Por qué los pacientes viajan a México', p: ['La razón principal es el costo. Los honorarios de tratamientos restaurativos en México suelen ser bastante más bajos que en Estados Unidos o Canadá, y muchas clínicas usan los mismos sistemas de implantes y materiales.', 'La cercanía también cuenta. Cancún tiene vuelos directos desde muchas ciudades de Norteamérica, así que un viaje de tratamiento puede caber en una semana.'] },
        { h: 'Cómo elegir una clínica', p: ['Una buena clínica responde con gusto preguntas detalladas antes de que te comprometas. Pide:'], list: ['Nombre, formación y cédula profesional del dentista que te atenderá', 'Un plan de tratamiento por escrito con cada procedimiento', 'Un presupuesto desglosado, incluido lo que no cubre', 'La marca del implante o material que se usará', 'Qué pasa si algo necesita atención cuando regreses a casa'] },
        { h: 'Cómo verificar la cédula de un dentista', p: ['En México, las cédulas profesionales se registran ante la Secretaría de Educación Pública. Puedes buscar el nombre del dentista en el registro nacional de profesionistas para confirmar su cédula y el título que ampara.'] },
        { h: 'Cuándo conviene atenderse en casa', p: ['El turismo dental no es para todos. Condiciones médicas complejas, tratamientos que requieren muchas visitas cortas o una buena relación con tu dentista de siempre pueden ser razones para atenderte cerca. Una clínica responsable te lo dirá.'] },
        { h: 'Planear según los tiempos de cicatrización', p: ['Algunos tratamientos, sobre todo los implantes, necesitan meses de cicatrización entre etapas. Normalmente eso implica dos viajes. Considera ambos en tu presupuesto y calendario antes de empezar.'] },
      ],
    },
  },
  'plan-trip': {
    en: {
      label: 'Plan your trip',
      title: 'Planning Your Dental Trip to Playa del Carmen',
      description: 'Practical travel planning for dental treatment in Playa del Carmen: flights to Cancún, airport transfers, where to stay, how long to plan for and recovery tips.',
      h1: 'Planning your dental trip.',
      lede: 'A little planning makes treatment days calmer. Here is what our patients find most useful to know before they book.',
      sections: [
        { h: 'Getting here', p: ['Fly into Cancún International Airport (CUN), which has direct flights from many U.S. and Canadian cities. Playa del Carmen is roughly 45 to 60 minutes south by road.', 'Shared shuttles, private transfers and buses all run between the airport and Playa del Carmen. Your coordinator can suggest options.'] },
        { h: 'When to book flights', p: ['Book travel only after you have your written treatment plan, so your dates match your appointments. Leave a buffer day at the end in case a fitting needs adjusting.'] },
        { h: 'Where to stay', p: ['Choose somewhere quiet and close to the clinic. For recovery days, a kitchen or reliable room service makes soft-food diets easier.'], list: ['Walking distance to the clinic', 'Air conditioning and a comfortable place to rest', 'Easy access to soft foods, soups and smoothies'] },
        { h: 'What to bring', p: [], list: ['Passport and travel insurance details', 'A list of any medications you take', 'Comfortable clothes for appointment days', 'Any recent dental records your coordinator has asked for, shared beforehand through a secure channel'] },
        { h: 'Recovery and enjoying the coast', p: ['After surgical treatment, plan quiet days. Your dentist will tell you when swimming, alcohol and strenuous activity are safe again. Many patients save beach days and excursions for the end of their stay.'] },
      ],
    },
    es: {
      label: 'Planea tu viaje',
      title: 'Cómo planear tu viaje dental a Playa del Carmen',
      description: 'Planeación práctica para tu tratamiento dental en Playa del Carmen: vuelos a Cancún, traslados, dónde hospedarte, cuánto tiempo considerar y consejos de recuperación.',
      h1: 'Planea tu viaje dental.',
      lede: 'Un poco de planeación hace que los días de tratamiento sean más tranquilos. Esto es lo que más les sirve a nuestros pacientes antes de reservar.',
      sections: [
        { h: 'Cómo llegar', p: ['Vuela al Aeropuerto Internacional de Cancún (CUN), con vuelos directos desde muchas ciudades de México, Estados Unidos y Canadá. Playa del Carmen está a unos 45 a 60 minutos al sur por carretera.', 'Hay transporte compartido, traslados privados y autobuses entre el aeropuerto y Playa del Carmen. Tu coordinador puede recomendarte opciones.'] },
        { h: 'Cuándo reservar vuelos', p: ['Reserva solo cuando tengas tu plan de tratamiento por escrito, para que las fechas coincidan con tus citas. Deja un día extra al final por si hay que ajustar algo.'] },
        { h: 'Dónde hospedarte', p: ['Elige un lugar tranquilo y cerca de la clínica. Para los días de recuperación, una cocina o un buen servicio a la habitación facilitan la dieta blanda.'], list: ['A poca distancia caminando de la clínica', 'Aire acondicionado y un lugar cómodo para descansar', 'Fácil acceso a alimentos blandos, sopas y licuados'] },
        { h: 'Qué llevar', p: [], list: ['Identificación o pasaporte y datos de tu seguro de viaje', 'Lista de medicamentos que tomas', 'Ropa cómoda para los días de cita', 'Estudios dentales recientes que te pida tu coordinador, compartidos antes por un canal seguro'] },
        { h: 'Recuperación y disfrutar la costa', p: ['Después de un tratamiento quirúrgico, planea días tranquilos. Tu dentista te dirá cuándo puedes volver a nadar, tomar alcohol o hacer actividad intensa. Muchos pacientes dejan la playa y las excursiones para el final de su estancia.'] },
      ],
    },
  },
};
