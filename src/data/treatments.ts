import type { Localized, TreatmentKey } from '../config/types';

/**
 * Treatment content. General patient education, written to be accurate and
 * conservative. Before a real-client launch, every treatment page must be
 * reviewed by a licensed dentist (see docs/COMPLIANCE.md).
 * Prices are NOT here: they live in site.config.ts and default to "to be confirmed".
 */
export interface TreatmentContent {
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  lede: string;
  trips: string;
  stay: string;
  duration: string;
  anesthesia: string;
  overview: string[];
  goodFor: string[];
  process: { h: string; p: string }[];
  recovery: string[];
  faqs: { q: string; a: string }[];
}

export const treatments: Record<TreatmentKey, Localized<TreatmentContent>> = {
  'dental-implants': {
    en: {
      name: 'Dental implants',
      short: 'A permanent replacement for one or more missing teeth, anchored in the jaw and finished with a natural-looking crown.',
      metaTitle: 'Dental Implants in Playa del Carmen, Mexico',
      metaDescription: 'Dental implants in Playa del Carmen for patients from the U.S. and Canada: how treatment works, typical timelines, two-trip planning and itemized estimates.',
      lede: 'An implant replaces the root of a missing tooth with a small titanium or zirconia post. Once it has bonded with the bone, it supports a crown that looks and works like a natural tooth.',
      trips: '2 trips, usually 3 to 6 months apart',
      stay: '4 to 6 days, then 5 to 7 days',
      duration: 'About 3 to 6 months in total',
      anesthesia: 'Local anesthesia; sedation options discussed case by case',
      overview: [
        'Implants are the closest thing dentistry has to replacing a tooth from the root up. Because the post is anchored in the jaw, it does not rely on neighbouring teeth for support, which is the main difference from a traditional bridge.',
        'For patients who travel, implant treatment is usually split into two visits. The first places the implant; the second, after the bone has healed around it, fits the final crown. Your dentist will confirm whether a temporary tooth can be placed in the meantime.',
      ],
      goodFor: [
        'One or several missing teeth, with healthy gums',
        'Patients who would rather not file down neighbouring teeth for a bridge',
        'Enough jawbone to support an implant, or willingness to have a bone graft first if needed',
      ],
      process: [
        { h: 'Video consultation', p: 'Your dentist reviews your goals and any recent images you already have, and explains whether implants are a suitable option.' },
        { h: 'Assessment in the clinic', p: 'A 3D scan confirms bone volume and nerve position before anything is placed.' },
        { h: 'Implant placement', p: 'The post is placed under local anesthesia. Most patients describe the next few days as sore rather than painful.' },
        { h: 'Healing at home', p: 'Over the following months the bone bonds with the implant. Your coordinator schedules check-ins while you are home.' },
        { h: 'Final crown', p: 'On your second visit, an abutment and custom crown are fitted and the bite is adjusted.' },
      ],
      recovery: [
        'Expect swelling and tenderness for a few days after placement. Soft foods and cold compresses help.',
        'Plan to avoid swimming, alcohol and strenuous exercise for the first days; your dentist will give personal instructions.',
        'Implants need the same care as natural teeth: brushing, flossing and regular cleanings.',
      ],
      faqs: [
        { q: 'Can I have the implant and crown in one trip?', a: 'Sometimes, with an "immediate load" approach, but most cases need several months of healing first. Your dentist will tell you which applies after assessing your bone.' },
        { q: 'What if I need a bone graft?', a: 'A graft adds healing time and may add a visit. It will be listed separately in your estimate so you can see the full cost.' },
        { q: 'Which implant brands do you use?', a: '[Implant systems used by the clinic, to be confirmed.] Ask your dentist for the brand and keep the details for your records at home.' },
      ],
    },
    es: {
      name: 'Implantes dentales',
      short: 'Un reemplazo permanente para uno o varios dientes, anclado en el hueso y terminado con una corona de aspecto natural.',
      metaTitle: 'Implantes dentales en Playa del Carmen',
      metaDescription: 'Implantes dentales en Playa del Carmen: cómo funciona el tratamiento, tiempos habituales, planeación en dos viajes y presupuesto desglosado.',
      lede: 'Un implante reemplaza la raíz de un diente perdido con un pequeño poste de titanio o zirconia. Cuando se integra al hueso, sostiene una corona que se ve y funciona como un diente natural.',
      trips: '2 viajes, normalmente con 3 a 6 meses de diferencia',
      stay: '4 a 6 días, luego 5 a 7 días',
      duration: 'Entre 3 y 6 meses en total',
      anesthesia: 'Anestesia local; las opciones de sedación se valoran en cada caso',
      overview: [
        'El implante es lo más cercano a reponer un diente desde la raíz. Como el poste se ancla en el hueso, no depende de los dientes vecinos, y esa es la principal diferencia con un puente tradicional.',
        'Si viajas para tu tratamiento, lo habitual es dividirlo en dos visitas. En la primera se coloca el implante; en la segunda, cuando el hueso ya cicatrizó, se coloca la corona definitiva. Tu dentista te dirá si puedes llevar un diente provisional mientras tanto.',
      ],
      goodFor: [
        'Uno o varios dientes perdidos, con encías sanas',
        'Quienes prefieren no desgastar los dientes vecinos para un puente',
        'Suficiente hueso para sostener el implante, o disposición a un injerto previo si hace falta',
      ],
      process: [
        { h: 'Consulta por videollamada', p: 'Tu dentista revisa tus objetivos y las imágenes recientes que ya tengas, y te explica si los implantes son una buena opción.' },
        { h: 'Valoración en la clínica', p: 'Una tomografía 3D confirma el volumen de hueso y la posición de los nervios antes de colocar nada.' },
        { h: 'Colocación del implante', p: 'El poste se coloca con anestesia local. La mayoría de los pacientes describe los días siguientes como molestos más que dolorosos.' },
        { h: 'Cicatrización en casa', p: 'Durante los meses siguientes el hueso se integra al implante. Tu coordinador agenda revisiones a distancia.' },
        { h: 'Corona definitiva', p: 'En tu segunda visita se colocan el pilar y la corona a la medida, y se ajusta la mordida.' },
      ],
      recovery: [
        'Es normal tener inflamación y sensibilidad unos días después de la colocación. Ayudan los alimentos blandos y las compresas frías.',
        'Evita nadar, el alcohol y el ejercicio intenso los primeros días; tu dentista te dará indicaciones personales.',
        'Los implantes necesitan los mismos cuidados que los dientes naturales: cepillado, hilo dental y limpiezas periódicas.',
      ],
      faqs: [
        { q: '¿Puedo tener el implante y la corona en un solo viaje?', a: 'A veces sí, con una técnica de carga inmediata, pero la mayoría de los casos necesita varios meses de cicatrización. Tu dentista te dirá cuál es tu caso después de valorar tu hueso.' },
        { q: '¿Qué pasa si necesito un injerto de hueso?', a: 'El injerto suma tiempo de cicatrización y puede sumar una visita. Aparecerá por separado en tu presupuesto para que veas el costo completo.' },
        { q: '¿Qué marcas de implantes usan?', a: '[Sistemas de implantes que usa la clínica, por confirmar.] Pide a tu dentista la marca y guarda los datos en tu expediente.' },
      ],
    },
  },
  'all-on-4': {
    en: {
      name: 'All-on-4',
      short: 'A full arch of fixed teeth supported by four implants. A common option for patients replacing dentures or failing teeth.',
      metaTitle: 'All-on-4 Dental Implants in Playa del Carmen',
      metaDescription: 'All-on-4 full-arch implants in Playa del Carmen: who it suits, the two-visit process, temporary and final teeth, and how estimates work.',
      lede: 'All-on-4 replaces a full arch of teeth with a fixed bridge supported by four implants. Two are placed at an angle at the back to make the most of available bone.',
      trips: '2 trips',
      stay: '5 to 7 days, then 5 to 7 days',
      duration: 'About 3 to 6 months between visits',
      anesthesia: 'Local anesthesia with sedation options',
      overview: [
        'All-on-4 is designed for people who have lost most of their teeth in an arch, or whose remaining teeth cannot be saved. Instead of an implant for every tooth, four implants support a complete fixed bridge that is not removed at night.',
        'In many cases a temporary fixed bridge is fitted within days of surgery, so you go home with teeth. The final bridge, usually stronger and more refined, is made after healing.',
      ],
      goodFor: [
        'Patients with loose dentures who want fixed teeth',
        'Several failing teeth in one arch',
        'Moderate bone loss where angled implants can avoid grafting',
      ],
      process: [
        { h: 'Video consultation', p: 'Discuss your goals, medical history overview and whether full-arch treatment is appropriate.' },
        { h: 'Planning visit and surgery', p: 'A 3D scan guides implant placement. Any remaining teeth are removed and four implants placed in the same appointment.' },
        { h: 'Temporary teeth', p: 'A fixed temporary bridge is usually fitted within a few days, before you fly home.' },
        { h: 'Healing', p: 'The implants integrate over several months while you follow a soft-food plan.' },
        { h: 'Final bridge', p: 'Your second visit fits the final bridge, checks the bite and teaches you how to clean around it.' },
      ],
      recovery: [
        'The first week involves swelling and a soft-food diet. Plan quiet days rather than excursions.',
        'Temporary teeth are for appearance and light chewing; your dentist will explain what to avoid.',
        'Regular professional cleanings are important for long-term implant health.',
      ],
      faqs: [
        { q: 'All-on-4 or All-on-6?', a: 'It depends mainly on bone volume and bite forces. Some patients benefit from the extra support of six implants. Your dentist will explain the reasoning for your case.' },
        { q: 'Is the bridge removable?', a: 'No. It is fixed to the implants and only your dentist removes it, for maintenance.' },
      ],
    },
    es: {
      name: 'All-on-4',
      short: 'Una arcada completa de dientes fijos sobre cuatro implantes. Opción frecuente para quienes dejan la dentadura removible.',
      metaTitle: 'All-on-4 en Playa del Carmen',
      metaDescription: 'All-on-4 en Playa del Carmen: para quién es, el proceso en dos visitas, dientes provisionales y definitivos, y cómo funciona el presupuesto.',
      lede: 'All-on-4 reemplaza una arcada completa con un puente fijo sobre cuatro implantes. Los dos posteriores se colocan inclinados para aprovechar al máximo el hueso disponible.',
      trips: '2 viajes',
      stay: '5 a 7 días, luego 5 a 7 días',
      duration: 'Entre 3 y 6 meses entre visitas',
      anesthesia: 'Anestesia local con opciones de sedación',
      overview: [
        'All-on-4 está pensado para quienes han perdido la mayoría de los dientes de una arcada o cuyos dientes restantes ya no se pueden salvar. En lugar de un implante por diente, cuatro implantes sostienen un puente fijo completo que no se retira por la noche.',
        'En muchos casos se coloca un puente fijo provisional pocos días después de la cirugía, así que regresas a casa con dientes. El puente definitivo, más resistente y estético, se fabrica después de la cicatrización.',
      ],
      goodFor: [
        'Pacientes con dentadura removible floja que quieren dientes fijos',
        'Varios dientes dañados en una misma arcada',
        'Pérdida moderada de hueso, donde los implantes inclinados pueden evitar un injerto',
      ],
      process: [
        { h: 'Consulta por videollamada', p: 'Hablamos de tus objetivos, tu historial general y si un tratamiento de arcada completa es adecuado.' },
        { h: 'Planeación y cirugía', p: 'Una tomografía 3D guía la colocación. Los dientes restantes se retiran y los cuatro implantes se colocan en la misma cita.' },
        { h: 'Dientes provisionales', p: 'Normalmente se coloca un puente fijo provisional a los pocos días, antes de tu regreso.' },
        { h: 'Cicatrización', p: 'Los implantes se integran durante varios meses mientras sigues una dieta blanda.' },
        { h: 'Puente definitivo', p: 'En tu segunda visita se coloca el puente definitivo, se revisa la mordida y te enseñamos a limpiarlo.' },
      ],
      recovery: [
        'La primera semana hay inflamación y dieta blanda. Planea días tranquilos en lugar de excursiones.',
        'Los dientes provisionales son para la estética y masticación ligera; tu dentista te dirá qué evitar.',
        'Las limpiezas profesionales periódicas son clave para la salud del implante a largo plazo.',
      ],
      faqs: [
        { q: '¿All-on-4 o All-on-6?', a: 'Depende sobre todo del volumen de hueso y la fuerza de la mordida. Algunos pacientes se benefician del soporte extra de seis implantes. Tu dentista te explicará el porqué en tu caso.' },
        { q: '¿El puente se puede quitar?', a: 'No. Va fijo a los implantes y solo tu dentista lo retira, para mantenimiento.' },
      ],
    },
  },
  'all-on-6': {
    en: {
      name: 'All-on-6',
      short: 'Six implants supporting a full arch, often recommended where extra stability or bone support is needed.',
      metaTitle: 'All-on-6 Dental Implants in Playa del Carmen',
      metaDescription: 'All-on-6 full-arch implants in Playa del Carmen: how six implants differ from four, who it suits, the process and typical timelines.',
      lede: 'All-on-6 follows the same idea as All-on-4, with two additional implants to spread the load of a full fixed bridge.',
      trips: '2 trips',
      stay: '5 to 7 days, then 5 to 7 days',
      duration: 'About 3 to 6 months between visits',
      anesthesia: 'Local anesthesia with sedation options',
      overview: [
        'Six implants distribute biting forces across more points. Dentists often recommend this approach for the upper jaw, where bone is softer, or for patients with a strong bite.',
        'The process, temporary teeth and recovery are very similar to All-on-4. The difference is mainly in planning and cost, both of which your dentist will explain.',
      ],
      goodFor: [
        'Full-arch replacement where bone volume allows six implants',
        'Patients with strong bite forces or who grind their teeth',
        'Upper-jaw cases where extra support is advised',
      ],
      process: [
        { h: 'Video consultation', p: 'Review your goals and whether full-arch treatment is suitable.' },
        { h: 'Planning and surgery', p: 'A 3D scan guides placement of six implants, usually in one appointment.' },
        { h: 'Temporary teeth', p: 'A fixed temporary bridge is usually fitted within days.' },
        { h: 'Healing', p: 'Several months of integration while you are home.' },
        { h: 'Final bridge', p: 'Fitted on your second visit, with bite adjustment and cleaning instructions.' },
      ],
      recovery: [
        'Expect swelling and a soft-food diet during the first week.',
        'Follow your dentist’s guidance on chewing with temporary teeth.',
        'Attend regular professional cleanings once the final bridge is fitted.',
      ],
      faqs: [
        { q: 'Is All-on-6 always better than All-on-4?', a: 'Not always. More implants are not automatically better if bone volume does not support them. The right number depends on your anatomy.' },
      ],
    },
    es: {
      name: 'All-on-6',
      short: 'Seis implantes que sostienen una arcada completa; suele recomendarse cuando hace falta más estabilidad o soporte óseo.',
      metaTitle: 'All-on-6 en Playa del Carmen',
      metaDescription: 'All-on-6 en Playa del Carmen: en qué se diferencia de All-on-4, para quién es, el proceso y los tiempos habituales.',
      lede: 'All-on-6 sigue la misma idea que All-on-4, con dos implantes adicionales que reparten la carga de un puente fijo completo.',
      trips: '2 viajes',
      stay: '5 a 7 días, luego 5 a 7 días',
      duration: 'Entre 3 y 6 meses entre visitas',
      anesthesia: 'Anestesia local con opciones de sedación',
      overview: [
        'Seis implantes reparten la fuerza de la mordida en más puntos. Muchos dentistas lo recomiendan para el maxilar superior, donde el hueso es más blando, o para pacientes con mordida fuerte.',
        'El proceso, los dientes provisionales y la recuperación son muy parecidos a All-on-4. La diferencia está sobre todo en la planeación y el costo, que tu dentista te explicará.',
      ],
      goodFor: [
        'Reemplazo de arcada completa cuando el hueso permite seis implantes',
        'Pacientes con mordida fuerte o que aprietan los dientes',
        'Casos del maxilar superior donde se recomienda más soporte',
      ],
      process: [
        { h: 'Consulta por videollamada', p: 'Revisamos tus objetivos y si el tratamiento de arcada completa es adecuado.' },
        { h: 'Planeación y cirugía', p: 'Una tomografía 3D guía la colocación de seis implantes, normalmente en una sola cita.' },
        { h: 'Dientes provisionales', p: 'Normalmente se coloca un puente fijo provisional a los pocos días.' },
        { h: 'Cicatrización', p: 'Varios meses de integración mientras estás en casa.' },
        { h: 'Puente definitivo', p: 'Se coloca en tu segunda visita, con ajuste de mordida e indicaciones de limpieza.' },
      ],
      recovery: [
        'Es normal la inflamación y una dieta blanda la primera semana.',
        'Sigue las indicaciones de tu dentista para masticar con los dientes provisionales.',
        'Acude a limpiezas profesionales periódicas una vez colocado el puente definitivo.',
      ],
      faqs: [
        { q: '¿All-on-6 siempre es mejor que All-on-4?', a: 'No siempre. Más implantes no es mejor si el hueso no los soporta. El número adecuado depende de tu anatomía.' },
      ],
    },
  },
  'porcelain-veneers': {
    en: {
      name: 'Porcelain veneers',
      short: 'Thin, custom-made porcelain shells that refine the shape, shade and alignment of your front teeth.',
      metaTitle: 'Porcelain Veneers in Playa del Carmen, Mexico',
      metaDescription: 'Porcelain veneers in Playa del Carmen: what they can change, how a smile design is planned, the one-trip process and long-term care.',
      lede: 'Veneers are thin layers of porcelain bonded to the front of your teeth. They can change shape, colour and small alignment issues in a single trip.',
      trips: '1 trip',
      stay: '7 to 10 days',
      duration: 'About 1 to 2 weeks',
      anesthesia: 'Local anesthesia during preparation',
      overview: [
        'A good veneer case starts with planning, not porcelain. Your dentist will look at how your teeth, lips and face work together and agree a shade and shape with you before anything is prepared.',
        'Preparing teeth for veneers usually means removing a thin layer of enamel, which cannot be reversed. A responsible dentist will tell you if a more conservative option, such as whitening or bonding, would achieve your goal.',
      ],
      goodFor: [
        'Discoloration that does not respond to whitening',
        'Chipped, worn or uneven front teeth',
        'Small gaps or mild misalignment',
      ],
      process: [
        { h: 'Video consultation', p: 'Share what you would like to change and discuss whether veneers are the right approach.' },
        { h: 'Smile design', p: 'Photos and scans are used to plan shape and shade, often with a preview you can see before preparation.' },
        { h: 'Preparation and temporaries', p: 'Teeth are prepared under local anesthesia and temporary veneers are fitted.' },
        { h: 'Fitting', p: 'Final porcelain veneers are bonded, checked and polished a few days later.' },
      ],
      recovery: [
        'Some temperature sensitivity is common for a short time after preparation.',
        'Avoid biting very hard objects such as ice or pen caps.',
        'A night guard may be recommended if you grind your teeth.',
      ],
      faqs: [
        { q: 'How long do veneers last?', a: 'With good care, porcelain veneers commonly last many years, but they are not permanent and may need replacing eventually. Your dentist will explain what affects longevity.' },
        { q: 'Can I choose any shade?', a: 'You can choose with your dentist, who will advise on a shade that looks natural with your skin tone and remaining teeth.' },
      ],
    },
    es: {
      name: 'Carillas de porcelana',
      short: 'Láminas delgadas hechas a la medida que mejoran la forma, el tono y la alineación de los dientes frontales.',
      metaTitle: 'Carillas de porcelana en Playa del Carmen',
      metaDescription: 'Carillas de porcelana en Playa del Carmen: qué pueden cambiar, cómo se planea el diseño de sonrisa, el proceso en un viaje y los cuidados.',
      lede: 'Las carillas son láminas delgadas de porcelana que se adhieren a la cara frontal de los dientes. Pueden cambiar forma, color y pequeños detalles de alineación en un solo viaje.',
      trips: '1 viaje',
      stay: '7 a 10 días',
      duration: 'De 1 a 2 semanas',
      anesthesia: 'Anestesia local durante la preparación',
      overview: [
        'Un buen caso de carillas empieza por la planeación, no por la porcelana. Tu dentista revisa cómo funcionan juntos tus dientes, labios y rostro, y acuerda contigo el tono y la forma antes de preparar nada.',
        'Preparar los dientes para carillas normalmente implica retirar una capa delgada de esmalte, y eso no se puede revertir. Un dentista responsable te dirá si una opción más conservadora, como el blanqueamiento o la resina, lograría tu objetivo.',
      ],
      goodFor: [
        'Manchas que no mejoran con blanqueamiento',
        'Dientes frontales despostillados, desgastados o desiguales',
        'Espacios pequeños o desalineación leve',
      ],
      process: [
        { h: 'Consulta por videollamada', p: 'Cuéntanos qué te gustaría cambiar y valoramos si las carillas son el camino adecuado.' },
        { h: 'Diseño de sonrisa', p: 'Con fotos y escaneos se planean forma y tono, muchas veces con una vista previa antes de preparar.' },
        { h: 'Preparación y provisionales', p: 'Los dientes se preparan con anestesia local y se colocan carillas provisionales.' },
        { h: 'Colocación', p: 'Las carillas definitivas se adhieren, revisan y pulen unos días después.' },
      ],
      recovery: [
        'Es común sentir algo de sensibilidad al frío o calor por poco tiempo.',
        'Evita morder objetos muy duros como hielo o tapas de pluma.',
        'Si aprietas los dientes, quizá te recomienden una guarda nocturna.',
      ],
      faqs: [
        { q: '¿Cuánto duran las carillas?', a: 'Con buenos cuidados, las carillas de porcelana suelen durar muchos años, pero no son permanentes y con el tiempo pueden requerir reemplazo. Tu dentista te explicará qué influye en su duración.' },
        { q: '¿Puedo elegir cualquier tono?', a: 'Lo eliges con tu dentista, quien te recomendará un tono que se vea natural con tu piel y tus demás dientes.' },
      ],
    },
  },
  'dental-crowns': {
    en: {
      name: 'Dental crowns',
      short: 'Strong, tooth-colored restorations that protect damaged or heavily filled teeth.',
      metaTitle: 'Dental Crowns in Playa del Carmen, Mexico',
      metaDescription: 'Dental crowns in Playa del Carmen: when a crown is needed, materials, the one-trip process and how to care for your new crown.',
      lede: 'A crown covers a tooth that is cracked, worn or heavily filled, restoring its shape and protecting it from further damage.',
      trips: '1 trip',
      stay: '5 to 7 days',
      duration: 'About 1 week',
      anesthesia: 'Local anesthesia',
      overview: [
        'Crowns are one of the most common restorations in dentistry. Modern ceramic and zirconia crowns are strong and can be matched closely to your natural teeth.',
        'Sometimes a tooth needs a root canal before a crown. If so, it will be listed in your treatment plan and estimate before you travel.',
      ],
      goodFor: [
        'Cracked or broken teeth',
        'Teeth with large old fillings',
        'Teeth after root canal treatment',
      ],
      process: [
        { h: 'Video consultation', p: 'Your dentist reviews which teeth may need crowns and why.' },
        { h: 'Preparation and scan', p: 'The tooth is shaped and scanned; a temporary crown protects it.' },
        { h: 'Fitting', p: 'The final crown is cemented and the bite is checked a few days later.' },
      ],
      recovery: [
        'Mild sensitivity for a few days is normal.',
        'Brush and floss as usual; crowns need the same care as natural teeth.',
      ],
      faqs: [
        { q: 'Which material is best?', a: 'It depends on the tooth’s position and your bite. Zirconia is very strong; layered ceramics can look more translucent at the front of the mouth.' },
      ],
    },
    es: {
      name: 'Coronas dentales',
      short: 'Restauraciones resistentes del color del diente que protegen piezas dañadas o con resinas grandes.',
      metaTitle: 'Coronas dentales en Playa del Carmen',
      metaDescription: 'Coronas dentales en Playa del Carmen: cuándo se necesitan, materiales, el proceso en un viaje y cómo cuidarlas.',
      lede: 'Una corona cubre un diente fracturado, desgastado o con una restauración grande, le devuelve su forma y lo protege de más daño.',
      trips: '1 viaje',
      stay: '5 a 7 días',
      duration: 'Alrededor de 1 semana',
      anesthesia: 'Anestesia local',
      overview: [
        'Las coronas son de las restauraciones más comunes en odontología. Las coronas actuales de cerámica y zirconia son resistentes y se igualan muy bien al color de tus dientes.',
        'A veces un diente necesita endodoncia antes de la corona. Si es tu caso, aparecerá en tu plan y presupuesto antes de que viajes.',
      ],
      goodFor: [
        'Dientes fracturados o rotos',
        'Dientes con resinas o amalgamas grandes',
        'Dientes después de una endodoncia',
      ],
      process: [
        { h: 'Consulta por videollamada', p: 'Tu dentista revisa qué dientes podrían necesitar corona y por qué.' },
        { h: 'Preparación y escaneo', p: 'Se talla y escanea el diente; una corona provisional lo protege.' },
        { h: 'Colocación', p: 'La corona definitiva se cementa y se revisa la mordida unos días después.' },
      ],
      recovery: [
        'Es normal una sensibilidad leve unos días.',
        'Cepíllate y usa hilo dental como siempre; las coronas necesitan los mismos cuidados que tus dientes.',
      ],
      faqs: [
        { q: '¿Qué material es mejor?', a: 'Depende de la posición del diente y de tu mordida. La zirconia es muy resistente; las cerámicas estratificadas pueden verse más translúcidas en la zona frontal.' },
      ],
    },
  },
  'full-mouth-restoration': {
    en: {
      name: 'Full-mouth restoration',
      short: 'A coordinated plan that combines treatments to restore function, comfort and appearance.',
      metaTitle: 'Full-Mouth Restoration in Playa del Carmen, Mexico',
      metaDescription: 'Full-mouth restoration in Playa del Carmen: how combined treatment plans are designed, phased across trips and estimated in writing.',
      lede: 'When several teeth need work, treating them one at a time can lead to a patchwork result. A full-mouth plan looks at your bite, comfort and appearance together.',
      trips: '1 to 3 trips',
      stay: 'Depends on your plan',
      duration: 'From a few weeks to several months',
      anesthesia: 'Local anesthesia; sedation options discussed',
      overview: [
        'Full-mouth restoration is not a single procedure. It may combine crowns, implants, veneers, root canals or gum treatment, planned in a sequence that makes sense for your health and your travel.',
        'Because these plans are larger, it is especially important to have everything in writing: each procedure, materials, number of visits and total estimated cost.',
      ],
      goodFor: [
        'Worn, broken or missing teeth across both arches',
        'Bite problems causing discomfort',
        'Patients who want one coordinated plan rather than piecemeal treatment',
      ],
      process: [
        { h: 'Video consultation', p: 'Discuss your concerns, priorities and timeline.' },
        { h: 'Comprehensive assessment', p: 'Scans, photos and a full examination on your first visit.' },
        { h: 'Phased plan', p: 'A written plan sequences treatment across one or more trips.' },
        { h: 'Treatment and review', p: 'Each phase is followed by a review before moving to the next.' },
      ],
      recovery: [
        'Recovery depends on which treatments are combined; your plan will set out what to expect at each stage.',
        'Build rest days into your trip, particularly after surgical phases.',
      ],
      faqs: [
        { q: 'Can I do it all in one trip?', a: 'Sometimes. It depends on whether implants or healing time are involved. Your plan will show the realistic number of trips.' },
      ],
    },
    es: {
      name: 'Rehabilitación oral completa',
      short: 'Un plan coordinado que combina tratamientos para recuperar función, comodidad y estética.',
      metaTitle: 'Rehabilitación oral completa en Playa del Carmen',
      metaDescription: 'Rehabilitación oral completa en Playa del Carmen: cómo se diseña un plan combinado, por fases y con presupuesto por escrito.',
      lede: 'Cuando varios dientes necesitan atención, tratarlos uno por uno puede dar un resultado disparejo. Un plan integral considera mordida, comodidad y estética en conjunto.',
      trips: '1 a 3 viajes',
      stay: 'Según tu plan',
      duration: 'De algunas semanas a varios meses',
      anesthesia: 'Anestesia local; opciones de sedación a valorar',
      overview: [
        'La rehabilitación oral completa no es un solo procedimiento. Puede combinar coronas, implantes, carillas, endodoncias o tratamiento de encías, en un orden que tenga sentido para tu salud y tus viajes.',
        'Como son planes más amplios, es especialmente importante tener todo por escrito: cada procedimiento, materiales, número de visitas y costo total estimado.',
      ],
      goodFor: [
        'Dientes desgastados, rotos o perdidos en ambas arcadas',
        'Problemas de mordida que causan molestias',
        'Quienes prefieren un plan coordinado en lugar de tratamientos sueltos',
      ],
      process: [
        { h: 'Consulta por videollamada', p: 'Hablamos de tus preocupaciones, prioridades y tiempos.' },
        { h: 'Valoración integral', p: 'Escaneos, fotos y una revisión completa en tu primera visita.' },
        { h: 'Plan por fases', p: 'Un plan por escrito ordena el tratamiento en uno o varios viajes.' },
        { h: 'Tratamiento y revisión', p: 'Cada fase termina con una revisión antes de pasar a la siguiente.' },
      ],
      recovery: [
        'La recuperación depende de los tratamientos combinados; tu plan te dirá qué esperar en cada etapa.',
        'Incluye días de descanso en tu viaje, sobre todo después de fases quirúrgicas.',
      ],
      faqs: [
        { q: '¿Se puede hacer todo en un viaje?', a: 'A veces. Depende de si hay implantes o tiempos de cicatrización. Tu plan mostrará el número realista de viajes.' },
      ],
    },
  },
};
