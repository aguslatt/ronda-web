/* ==========================================================================
   Brief digital · «El mate que te debo»
   Todos los textos, cifras, fechas, imágenes y videos se editan desde este archivo.
   Regla: solo texto del TIF (Trabajo Integrador Final de Publicidad, UADE, de
   Gutiérrez Pinzón y Lattanzi) o de las piezas de la carpeta de anexos.
   Cada bloque indica el apartado del TIF que lo respalda.
   ========================================================================== */
import type { ImageName } from './components/Picture'

export interface ImageRef {
  name: ImageName
  alt: string
}

export interface VideoRef {
  src: string
  poster: ImageName
  title: string
  duration: string
}

const video = (file: string) => `./video/${file}.mp4`

export const site = {
  campaign: 'El mate que te debo',
  brand: 'Yerba Mate Romance',
  label: 'Brief digital',
  // Figura 24 del TIF
  title: 'Brief de la campaña "El mate que te debo"',
  boardTag: 'Campaña "El mate que te debo"',
  period: '5 de abril al 27 de junio de 2027',
  // Apartado 7.5: «La campaña tiene su propia landing: Landing Romance»
  landingUrl: 'https://el-mate-que-te-debo.vercel.app/',
  landingLabel: 'Landing Romance',
  logo: { name: 'romance-logo-verde', alt: 'Yerba Mate Romance' } satisfies ImageRef,
  logoLight: { name: 'romance-logo-blanco', alt: 'Yerba Mate Romance' } satisfies ImageRef,
}

/* Capítulos del TIF que encabezan cada lámina */
export const chapters = {
  brief: 'Estrategia y brief',
  creative: 'Propuesta creativa',
  media: 'Propuesta de medios',
}

export const nav: { label: string; href: string; sections: string[] }[] = [
  { label: 'Diagnóstico', href: '#diagnostico', sections: ['diagnostico'] },
  { label: 'Brief', href: '#objetivos', sections: ['objetivos', 'publico', 'insight'] },
  { label: 'Propuesta creativa', href: '#concepto', sections: ['concepto', 'buzon', 'key-visual', 'testimoniales', 'piezas'] },
  { label: 'Medios', href: '#medios', sections: ['medios', 'calendario'] },
  { label: 'Presupuesto', href: '#presupuesto', sections: ['presupuesto', 'cierre'] },
]

/* Videos de la carpeta de anexos ------------------------------------------- */
export const videos = {
  lanzamiento: { src: video('lanzamiento'), poster: 'poster-lanzamiento', title: 'Video de lanzamiento', duration: '0:49' },
  armado: { src: video('armado-buzon'), poster: 'poster-armado', title: 'Video de armado "Buzón Romance"', duration: '0:37' },
  amistad: { src: video('amistad'), poster: 'poster-amistad', title: 'Testimonial "Amistad"', duration: '1:09' },
  abuela: { src: video('abuela-nieta'), poster: 'poster-abuela-nieta', title: 'Testimonial "Abuela y nieta"', duration: '1:40' },
  padre: { src: video('padre-hijo'), poster: 'poster-padre-hijo', title: 'Testimonial "Padre e hijo"', duration: '1:38' },
  cine: { src: video('cine'), poster: 'poster-cine', title: 'Spot de cine "Apagá tu celular"', duration: '0:26' },
} satisfies Record<string, VideoRef>

/* Portada: la serie gráfica (piezas 7 a 10) ---------------------------------- */
export const hero = {
  cta: { label: 'Leer el brief', href: '#diagnostico' },
  // Los textos de cada gráfica, tal como están en las piezas. Las fotos son las del set,
  // sin texto y alineadas para que el sillón quede quieto.
  steps: [
    {
      image: { name: 'cut-sofa-vacio', alt: 'El sillón Chesterfield del set de la campaña, vacío.' },
      headline: 'Hay alguien a quien le debés un poco de tu tiempo.',
      triad: ['Para recuperar un poco', 'El mate que te debo', 'de todo lo que nos perdimos'],
    },
    {
      image: { name: 'cut-sofa-amigas', alt: 'Dos amigas comparten un mate sentadas en el sillón.' },
      headline: 'Siempre hay tiempo para un mate.',
      triad: ['Por los recuerdos que vivimos', 'El mate que te debo', 'y los que nos quedan por vivir'],
    },
    {
      image: { name: 'cut-sofa-abuela-nieta', alt: 'Una abuela y su nieta comparten un mate en el sillón.' },
      headline: 'Te debía mucho más que un mate.',
      triad: ['Por las historias que nos unen', 'El mate que te debo', 'y todas las que nos quedan por vivir'],
    },
    {
      image: { name: 'cut-sofa-padre-hijo', alt: 'Un padre le alcanza un mate a su hijo, que sostiene una carta, en el sillón.' },
      headline: 'Te debía mucho más que un mate.',
      triad: ['Para recuperar un poco', 'El mate que te debo', 'de todo el tiempo que nos perdimos'],
    },
  ] satisfies { image: ImageRef; headline: string; triad: string[] }[],
}

/* 6.1 · Diagnóstico ---------------------------------------------------------- */
export const findings = {
  id: 'diagnostico',
  refs: '6.1 · 6.2',
  title: 'Diagnóstico.',
  question: '¿Qué lugar conserva la dimensión social del mate cuando cambiaron las formas de consumo y de socialización?',
  conclusions: [
    {
      lead: 'El hábito se individualizó, pero el significado social no se perdió.',
      text: 'El consumo en soledad creció, pero ocho de cada diez consumidores siguen asociando compartir mate con cercanía y confianza. Lo que se redujo es la frecuencia de la ocasión, no el valor de compartir.',
    },
    {
      lead: 'La categoría comunica el encuentro, pero no donde el encuentro sucede hoy.',
      text: 'Las marcas hablan de compartir desde Instagram y medios tradicionales, mientras que el streaming en vivo, que reproduce la dinámica de la ronda en la franja en que el mate acompaña el estudio y el trabajo, permanece vacante.',
    },
    {
      lead: 'Romance tiene el significado, pero no logró capitalizarlo.',
      text: 'La marca lleva el vínculo en su nombre, su historia y su packaging, y el público lo percibe. Sin embargo, el 69,0% no la conoce: la brecha no es de imagen, sino de notoriedad.',
    },
    {
      lead: 'El producto impulsa la elección; la prueba construye preferencia.',
      text: 'Se elige por sabor y se descubre en la góndola, por recomendación o en juntadas. La comunicación debe instalar el significado; la prueba, convertirlo en elección.',
    },
  ],
  synthesis:
    'En síntesis, el consumidor ya valora compartir mate y Romance ya tiene ese valor: falta hacerlo visible entre los jóvenes y apoyarse en la prueba para convertir asociación en elección.',
  campaignTypeLabel: 'Tipo de campaña',
  campaignType: 'Campaña integral de posicionamiento con un componente de activación de prueba.',
  explorerLabel: 'La encuesta',
  explorerIntro: 'Mové la perilla con tu apuesta y mirá el dato.',
  guess: { cta: 'Ver el dato', again: 'Probar de nuevo', hit: 'Le pegaste.', low: 'Te quedaste corto.', high: 'Te pasaste.', yours: 'Tu apuesta', real: 'La encuesta' },
  stats: [
    {
      tab: 'Cómo tomamos',
      question: 'De cada 100 personas que toman mate todas las semanas, ¿cuántas lo toman más veces solas que acompañadas?',
      display: '59,7%',
      value: 59.7,
      label: 'De quienes toman mate cada semana, lo toma más veces solo que acompañado.',
      base: 'Base: toman mate al menos una vez por semana (n = 315 de 403).',
      explanation: 'El mate sigue siendo diario para el 48,1%, pero predomina a solas: en la última ocasión, el 34,3% estaba solo y el 58,4% trabajaba o estudiaba.',
      refs: ['4.2'],
    },
    {
      tab: 'Qué significa compartir',
      question: 'De cada 100 encuestados, ¿cuántos creen que compartir mate genera cercanía y confianza?',
      display: '81,6%',
      value: 81.6,
      label: 'Considera que compartir mate genera cercanía y confianza.',
      base: 'Base: grado de acuerdo, escala de 1 a 5 (promedio 4,25).',
      explanation: 'Lo piensa también el 77,1% de quienes toman mate mayormente solos.',
      refs: ['4.2', '4.4'],
    },
    {
      tab: 'Dónde está la oportunidad',
      question: 'De cada 100 encuestados, ¿cuántos no conocen Romance?',
      display: '69%',
      value: 69,
      label: 'No conoce Romance.',
      base: 'Base: reconocimiento entre catorce marcas (n = 403).',
      explanation: 'Solo el 15,6% la reconoce y el 3,0% la consume; entre los 16 y 24 años el desconocimiento llega al 81%.',
      refs: ['4.2'],
    },
  ],
  method: {
    summary: 'Cómo se hizo la investigación',
    items: [
      'Encuesta digital del 25 de agosto al 6 de septiembre de 2026, con 403 respuestas válidas.',
      'Muestra no probabilística por conveniencia, difundida en redes y por reenvío.',
      'Entrevista en profundidad a Rosario Estrada, psicóloga clínica, el 9 de septiembre de 2026.',
    ],
  },
}

/* 6.3.1 a 6.3.4 · Objetivos y producto ----------------------------------------- */
export const objectives = {
  id: 'objetivos',
  refs: '6.3.1 · 6.3.2 · 6.3.3 · 6.3.4',
  title: 'Objetivos.',
  cards: [
    {
      tag: 'Objetivo de marketing',
      value: '+4%',
      text: 'Aumentar el consumo de la yerba Romance, un 4%, entre personas de 21 a 32 años del AMBA, en un plazo de un año, luego del lanzamiento de la campaña.',
    },
    {
      tag: 'Objetivo de comunicación',
      value: '60%',
      text: 'Dar a conocer Romance como una herramienta de relacionamiento social (lubricante social), al 60% del target entre el 5 de abril y el 27 de junio de 2027.',
    },
  ],
  jtbdLabel: 'Job To Be Done',
  jtbd: 'Posicionar a Romance, a través de la comunicación orientada a jóvenes adultos, como la yerba de elección, para el ritual de la ronda de mate.',
  goalsTitle: 'De la encuesta a la meta',
  goalsLabels: { from: 'Hoy', to: 'Meta' },
  goals: [
    { label: 'Reconocimiento asistido', from: 15.6, to: 30 },
    { label: 'Asociación con "compartir"', from: 21.1, to: 40 },
    { label: 'Consumo declarado', from: 3, to: 7 },
  ],
  goalsNote: 'Valores de base de la encuesta propia (capítulo 4), medidos otra vez antes y después de la campaña.',
  product: {
    image: {
      name: 'romance-tradicional',
      alt: 'Envase de Yerba Mate Romance Tradicional, con su medallón de dos manos que sostienen dos mates.',
    } satisfies ImageRef,
    label: 'Descripción del producto elegido',
    name: 'Romance Tradicional',
    formats: '500 g y 1 kg',
    facts: [
      { value: '7,6%', label: 'más accesible que el promedio de la categoría ($4.800 frente a $5.192 por kilo).' },
      { value: '55,1%', label: 'del mercado interno se concentra en el formato de 500 g, frente al 39,5% del kilo.' },
    ],
    benefits: [
      { label: 'Beneficio funcional', text: 'El rendimiento.' },
      { label: 'Beneficio emocional', text: 'El gesto de ofrecer y ser recibido.' },
    ],
  },
}

/* 6.3.5 a 6.3.9 · Público objetivo ---------------------------------------------- */
export const audience = {
  id: 'publico',
  refs: '6.3.5 a 6.3.9',
  title: 'Público objetivo.',
  text: 'Adultos jóvenes de 21 a 32 años del AMBA, sin distinción de nivel socioeconómico, que ya deciden y pagan su propia yerba. Viven solos, con amigos o en pareja, terminaron o están cursando una carrera o transitan sus primeros años de trabajo.',
  size: { value: '1.447.510', label: 'personas: 21 a 32 años, CABA y 24 partidos, NSE C2, C3 y D1, que toman mate al menos una vez por semana.' },
  clustersLabel: 'Clusters',
  clustersText: 'Dos clusters con el mismo hábito en momentos de vida distintos.',
  clusters: [
    { range: '21 a 27 años', name: 'Ceba solo en la facu', aim: 'Se busca la prueba' },
    { range: '28 a 32 años', name: 'Recién independizado', aim: 'Se busca la adopción' },
  ],
  switchLabel: '¿Qué siente, piensa y hace el target?',
  states: [
    {
      key: 'ahora',
      tab: 'Ahora',
      image: { name: 'cut-sofa-juli-sola', alt: 'Juli sola en el sillón del set, antes del reencuentro.' } satisfies ImageRef,
      rows: [
        { verb: 'Siente', text: 'Siente que el mate es su compañía cuando está solo y que compartirlo genera cercanía. Extraña las juntadas, pero no lo suficiente para organizarlas: si nadie propone, no pasa nada, y no lo vive como una pérdida.' },
        { verb: 'Piensa', text: 'Piensa que el mate es una costumbre más que un momento de encuentro. No piensa en marcas, piensa en sabor y suavidad. Romance, si la registró, es "una yerba más" o "algo de pareja". Nunca la pensó como una yerba para ofrecer.' },
        { verb: 'Hace', text: 'Hace exactamente lo contrario de lo que siente: toma mate solo casi todos los días, elige la yerba en la góndola más por sus atributos que por la marca en sí, comparte solo cuando alguien más propone y, cuando le ofrecen, siempre acepta.' },
      ],
    },
    {
      key: 'despues',
      tab: 'Luego de ver la comunicación',
      image: { name: 'cut-sofa-amigas', alt: 'Juli y Andy comparten un mate en el sillón.' } satisfies ImageRef,
      rows: [
        { verb: 'Sienta', text: 'Sienta que ofrecer un mate es la forma más simple de estar con alguien, y que no necesita una juntada para hacerlo: alcanza con que haya alguien al lado.' },
        { verb: 'Piense', text: 'Piense que Romance es la yerba que se ofrece. Que cuando la ve en la góndola, la asociación que hoy es latente ("compartir") aparezca por sobre "una yerba más".' },
        { verb: 'Haga', text: 'Haga una sola cosa distinta: que la próxima vez que esté cebando con alguien al lado, ofrezca. Y que cuando elija yerba, Romance esté en la mesa para ese gesto.' },
      ],
    },
  ],
  actionLabel: 'Acción deseada',
  action: 'Que el público ofrezca un mate con Romance: que la marca sea la excusa para proponer "¿unos mates?" y que esa invitación termine en una prueba compartida y en la elección de Romance en la siguiente compra.',
}

/* 6.3.10 · Insight ------------------------------------------------------------ */
export const insight = {
  id: 'insight',
  refs: '6.3.10 · 6.3.11',
  label: 'Insight',
  lead: 'Nadie rechaza un mate cuando se lo ofrecen y todos dicen que sí a la juntada; el problema es que la juntada cada vez ocurre menos.',
  line: 'El mate no perdió deseo, perdió ocasiones.',
  text: 'Romance no tiene que convencer a nadie de que compartir mate es bueno, tiene que devolverle la ocasión.',
  keyPointLabel: '¿Cuál es el punto más importante a comunicar?',
  keyPoint: 'Ofrecer un mate es la forma más simple de estar con alguien. Romance es la yerba para hacerlo.',
}

/* 7.2 a 7.4 · Concepto, reason why y tono ---------------------------------------- */
export const concept = {
  id: 'concepto',
  refs: '7.2 · 7.3 · 7.4',
  title: 'Concepto.',
  origin: 'Esa excusa ya existe en una frase que todos usan, "te debo unos mates". De ahí nace el concepto creativo:',
  name: 'El mate que te debo.',
  text: 'El concepto convierte cada encuentro pendiente en una deuda y a Romance en la forma de saldarla. No habla del mate como bebida, sino del tiempo que se le debe a un amigo, a una abuela o a un padre.',
  pieces: 'Todas las piezas terminan igual, alguien aparece con un mate cebado y la deuda queda saldada. El público no escucha que Romance acerca a las personas, lo ve.',
  signatureLabel: 'La firma',
  signature: 'Siempre hay tiempo para un mate.',
  signatureNote: 'La deuda no se reclama, sino que se paga con un mate.',
  reasonLabel: 'Reason why',
  reasonIntro: 'El concepto es creíble porque Romance no tiene que inventar su relación con el encuentro, ya la tiene.',
  reasons: [
    { title: 'La marca ya lo dice.', text: 'El nombre y el isotipo de las dos manos comunican el gesto de compartir desde el paquete.' },
    { title: 'Se puede probar.', text: 'Su sabor suave y equilibrado reduce la incertidumbre de "no sé si me va a gustar". Además, la campaña entrega 12.000 muestras de 100 g para que la deuda se pague con Romance.' },
    { title: 'Es accesible.', text: 'Cuesta un 7,6% menos que el promedio de la categoría ($4.800 frente a $5.192 por kilo), así que ofrecer un mate no es un gasto.' },
  ],
  toneLabel: 'Tono de comunicación',
  tone: 'Romance habla como quien ofrece un mate: trata al consumidor de vos, en coloquial argentino y dando por hecho que el otro va a decir que sí.',
  registers: [
    {
      name: 'Humor de observación para instalar el problema.',
      text: 'El video de lanzamiento apela a situaciones reconocibles, como el "tenemos que juntarnos" que nunca se concreta o la espera de "que Mercurio deje de estar retrógrado".',
    },
    {
      name: 'Emoción contenida para resolverlo.',
      text: 'Los testimoniales muestran a personas que leen una carta y se reencuentran, con pausas y sonrisas, sin dramatizar ni forzar el llanto.',
    },
  ],
  donts: ['No juzga a quien toma mate solo.', 'No explica por qué compartir es bueno.', 'Evita la nostalgia por la ronda de antes.'],
  institutional: 'La firma institucional de la marca, "Tus pasiones. Tu vida. Tu mate.", convive con el concepto.',
  // Guion literario del video de lanzamiento (anexo)
  script: {
    label: 'Guion',
    speaker: 'Agustina',
    lines: [
      'Tenemos que hablar. ¿Cuántas veces dijiste "tenemos que juntarnos" esta semana? Hoy vivimos nuestros vínculos a través de una pantalla. Hablamos todo el día por WhatsApp, reels, audios de cinco minutos… pero vernos en persona es un poco más complicado.',
      'Porque claro, siempre estamos esperando el momento ideal. O tener un ratito libre. O que Mercurio deje de estar retrógrado…',
      'Pero las ganas de encontrarnos siguen estando. Lo que nos faltan son las ocasiones.',
      'Por eso, Romance te invita a saldar esas deudas pendientes y darle a esa persona el tiempo que le debés. Encontrá nuestros buzones en más de 50 supermercados y escribile a esa persona a quien le debés un poco de tu tiempo.',
      'Escribí lo que tengas ganas de decirle, dejá tu carta y llevate una muestra de Romance para finalmente saldar tu deuda.',
      'Romance, El mate que te debo.',
    ],
    screen: 'Miércoles y jueves. 70 supermercados. Coto y Jumbo. CABA y GBA.',
  },
  launch: { piece: 'Pieza 1', where: 'YouTube, Instagram y TikTok, abril' },
  launchCutout: { name: 'cut-agustina', alt: 'Agustina, protagonista del video de lanzamiento.' } satisfies ImageRef,
}

/* 7.5 · Idea creativa: el Buzón Romance -------------------------------------------- */
export const mailbox = {
  id: 'buzon',
  refs: '7.5 · 7.9',
  title: 'Buzón Romance.',
  text: 'La idea lleva el concepto a la acción: en supermercados, en la calle y en apps de delivery, Romance instala el Buzón Romance para que cualquiera pueda escribirle una carta a alguien a quien le deba un mate.',
  questions: [
    {
      q: '¿Cómo funciona?',
      a: 'Quien deja su carta en la isla BTL de los supermercados recibe, a cambio de su mail, un mini pack de Romance de 100 g para saldar la deuda. La carta es la excusa y la muestra, la prueba de producto.',
    },
    {
      q: '¿Dónde está?',
      a: 'La isla del Buzón Romance, con promotora, funciona los miércoles y jueves en Coto y Jumbo del AMBA durante 140 jornadas entre abril y junio, y los stoppers con código QR acompañan todos los días en 70 supermercados. El Kiosco Romance va a plazas y universidades en 10 jornadas, y en Rappi la muestra llega con los pedidos de Rappi Turbo junto a una postal para dedicar.',
    },
    {
      q: '¿Qué produce?',
      a: 'Las cartas alimentan la campaña, ya que de ellas salen los testimoniales, la dinámica en Nadie Dice Nada y el videocaso.',
    },
  ],
  numbers: [
    { value: '12.000', label: 'muestras', sub: 'de 100 g' },
    { value: '140', label: 'jornadas', sub: 'de isla en Coto y Jumbo' },
    { value: '70', label: 'supermercados', sub: 'con stoppers y QR' },
    { value: '10', label: 'jornadas', sub: 'del Kiosco Romance' },
  ],
  armado: { piece: 'Pieza 2', where: 'YouTube y redes' },
  stand: { name: 'stand-btl', alt: 'Stand del Buzón Romance en un supermercado: un mostrador de madera con paquetes de Romance, un buzón rojo y una promotora con boina bordó que le entrega un paquete a una clienta.' } satisfies ImageRef,
  standCaption: 'Figura 28. Stand BTL en supermercado.',
  frames: { name: 'btl-fotogramas', alt: 'Cuatro fotogramas del video de armado: la imprenta que imprime las cartas, una mano que entrega la muestra de 100 g, el stand terminado y una pila de sobres de Romance.' } satisfies ImageRef,
  framesCaption: 'Figura 29. Video armado BTL (fotogramas).',
  aiNote: 'Algunas piezas se produjeron con inteligencia artificial generativa, siempre a partir del key visual: las imágenes, con ChatGPT (OpenAI, 2026) y Gemini (Google, 2026b), y el video, con Flow (Google, 2026a), la herramienta de Google que usa el modelo Veo.',
  landing: 'La campaña tiene su propia landing:',
}

/* 7.6 · Key visual y serie gráfica ---------------------------------------------------- */
export const keyVisual = {
  id: 'key-visual',
  refs: '7.6 · 7.7.1',
  title: 'Key visual.',
  text: 'El key visual funcionó como base del sistema gráfico de la campaña.',
  image: {
    name: 'key-visual',
    alt: 'Key visual: un padre y su hijo comparten un mate en un sillón Chesterfield. Arriba, el logo de Romance y el titular «Te debía mucho más que un mate.»; al centro, «El mate que te debo», entre «Para recuperar un poco» y «de todo el tiempo que nos perdimos».',
  } satisfies ImageRef,
  caption: 'Figura 25. Fotografía tomada en la producción de los testimoniales.',
  hint: 'Tocá cada punto del key visual.',
  // Posición de cada punto sobre la imagen (porcentajes) y su texto del apartado 7.6
  spots: [
    { x: 41, y: 7, label: 'Logo', text: 'La ubicación del logo por encima del paquete en todas las piezas.' },
    { x: 22, y: 17.5, label: 'Titular', text: 'El titular va en rojo, con el uso de mayúsculas y del punto final en los titulares.' },
    { x: 50, y: 37, label: 'Concepto', text: 'El concepto, en verde y al centro, entre dos frases que varían según la gráfica.' },
    { x: 26.5, y: 54, label: 'Paquete', text: 'Los colores salen del paquete, según el manual de marca.' },
    { x: 74, y: 92, label: 'Set', text: 'El set, la paleta y la tipografía se repiten en gráficas, testimoniales, spot de cine y Kiosco Romance, con la iluminación cálida de las gráficas.' },
  ],
  sharp: 'Sharp (2010) explica que una marca crece cuando es fácil de reconocer, gracias a elementos distintivos que se repiten siempre igual.',
  seriesLabel: 'Piezas 7 a 10. Serie gráfica.',
  series: [
    { name: 'grafica-01', alt: 'Gráfica: el sillón vacío. «Hay alguien a quien le debés un poco de tu tiempo.»' },
    { name: 'grafica-03', alt: 'Gráfica: dos amigas en el sillón. «Siempre hay tiempo para un mate.»' },
    { name: 'grafica-04', alt: 'Gráfica: abuela y nieta en el sillón. «Te debía mucho más que un mate.»' },
    { name: 'key-visual', alt: 'Gráfica: padre e hijo en el sillón. «Te debía mucho más que un mate.»' },
  ] satisfies ImageRef[],
}

/* 7.8 · Testimoniales (piezas 3 a 5) ------------------------------------------------------ */
export const testimonials = {
  id: 'testimoniales',
  refs: '7.4 · 7.8',
  title: 'Testimoniales.',
  text: 'Los testimoniales muestran a personas que leen una carta y se reencuentran, con pausas y sonrisas, sin dramatizar ni forzar el llanto.',
  interviewer: 'Entrevistadora',
  letterLabel: 'La carta',
  signature: ['Siempre hay tiempo para un mate.', 'Saldá tu deuda pendiente.'],
  stories: [
    {
      key: 'amistad',
      piece: 'Pieza 3',
      name: 'Amistad',
      people: 'Juli y Andy',
      reader: 'Juli',
      video: videos.amistad,
      sofa: 'cut-sofa-amigas' as ImageName,
      question: '¿Tenés algún amigo con el que antes te veías muchísimo y ahora casi nada?',
      answer: 'Tengo una de mis mejores amigas, con la que hablamos todo el tiempo, pero bueno, como andamos medio complicadas, por lo general no podemos vernos.',
      letter: [
        'Juli, sé que últimamente estuve bastante desaparecida. Se me juntaron un montón de cosas, el laburo, los cambios, la vida en general… y sin darme cuenta fui dejando pasar los días sin verte.',
        'Me da mucha tristeza pensar en todo el tiempo que pasó, porque sos de las pocas amigas con las que puedo ser yo misma, hablar de cualquier cosa y reírme hasta que me duela la panza. Extraño nuestras charlas, contarte hasta la más mínima cosa y saber que, pase lo que pase, siempre nos tenemos la una a la otra.',
        'Perdón por no haber estado tan presente. No quiero que la rutina nos siga robando momentos juntas. Te extraño mucho, Ju. Más de lo que te lo digo.',
      ],
      ending: 'Detrás de ella aparece Andy, sosteniendo un mate recién preparado.',
    },
    {
      key: 'abuela',
      piece: 'Pieza 4',
      name: 'Abuela y nieta',
      people: 'Liliana y Mikaela',
      reader: 'Liliana',
      video: videos.abuela,
      sofa: 'cut-sofa-abuela-nieta' as ImageName,
      question: '¿Sentís que últimamente compartís poco tiempo con tus nietos?',
      answer: 'Ay la verdad que sí, sé que es una etapa de la vida en la que ellos estudian, trabajan, tienen sus tiempos, y yo tengo que entenderlo. Me encantaría pero… igual los amo mucho.',
      letter: [
        'Abu, a veces pienso que crecí sabiendo que siempre ibas a estar ahí. Que podía pasar una semana, un mes, o el tiempo que fuera, y cuando volviera ibas a recibirme con el mismo abrazo de siempre. Y quizás por eso tantas veces dejo para después ir a verte.',
        'Me quedo con ganas de escucharte contar esas historias que ya me sé de memoria, de que me preguntes si comí, de pasar una tarde con vos sin hacer nada especial.',
        'No sé si te lo digo lo suficiente, pero sos una parte enorme de mi vida. Y no quiero que se me pase más tiempo sin disfrutarte. Te amo, Abu.',
      ],
      ending: 'Detrás de ella aparece Mikaela con un mate recién preparado.',
    },
    {
      key: 'padre',
      piece: 'Pieza 5',
      name: 'Padre e hijo',
      people: 'Facundo y Guillermo',
      reader: 'Facundo',
      video: videos.padre,
      sofa: 'cut-sofa-padre-hijo' as ImageName,
      question: '¿Sentís que compartís suficiente tiempo con tu papá?',
      answer: 'No sé si suficiente. Nos vemos, hablamos cada tanto, pero al no vivir con él, un poco se complica la diaria.',
      letter: [
        'Hijo, a veces me acuerdo de cuando eras chico y no necesitábamos mucho para pasarla bien. Cualquier excusa era buena para estar juntos, y yo no sabía cuánto iba a extrañar esos momentos.',
        'Hoy te veo grande, haciendo tu vida, tomando tus propias decisiones, y no sabés lo orgulloso que me hace verte crecer. Pero hay días en los que daría cualquier cosa por volver a tenerte un ratito más cerca. A veces me quedo pensando en todas las veces que podría haberte llamado, haberte preguntado cómo estabas o simplemente haber pasado a verte. Y me da miedo que, sin darnos cuenta, nos acostumbremos a vernos cada vez menos.',
        'Sé que ya no me necesitás como antes, pero quiero que sepas que yo sigo necesitando esos momentos con vos. Te quiero mucho, hijo. Y por más que crezcas, siempre voy a tener ganas de pasar un rato juntos.',
      ],
      ending: 'Detrás de él aparece Guillermo con un mate recién preparado.',
    },
  ],
}

/* 7.7 · Las 15 piezas ------------------------------------------------------------------- */
export type PieceMedia = { kind: 'video'; video: VideoRef } | { kind: 'image'; image: ImageRef; caption?: string }

export interface Piece {
  n: string
  name: string
  where: string
  media: PieceMedia[]
}

const img = (name: ImageName, alt: string, caption?: string): PieceMedia => ({ kind: 'image', image: { name, alt }, caption })
const vid = (v: VideoRef): PieceMedia => ({ kind: 'video', video: v })

export const pieces = {
  id: 'piezas',
  refs: '7.7 · 7.9',
  title: 'Piezas.',
  text: 'La campaña tiene 15 piezas, online y offline, que se desprenden del mismo concepto, se entienden por separado y cierran con la misma firma.',
  open: 'Ver la pieza',
  groups: [
    {
      name: 'Piezas audiovisuales y gráficas',
      items: [
        { n: '1', name: 'Video de lanzamiento', where: 'YouTube, Instagram y TikTok, abril', media: [vid(videos.lanzamiento)] },
        { n: '2', name: 'Video de armado "Buzón Romance"', where: 'YouTube y redes', media: [vid(videos.armado), img('stand-btl', mailbox.stand.alt, mailbox.standCaption), img('btl-fotogramas', mailbox.frames.alt, mailbox.framesCaption)] },
        { n: '3', name: 'Testimonial "Amistad"', where: 'Juli y Andy', media: [vid(videos.amistad)] },
        { n: '4', name: 'Testimonial "Abuela y nieta"', where: 'Liliana y Mikaela', media: [vid(videos.abuela)] },
        { n: '5', name: 'Testimonial "Padre e hijo"', where: 'Facundo y Guillermo', media: [vid(videos.padre)] },
        { n: '6', name: 'Spot de cine "Apagá tu celular"', where: 'Cinemark y Cinépolis, junio', media: [vid(videos.cine)] },
        {
          n: '7 a 10',
          name: 'Serie gráfica',
          where: 'Gráficas, posteos e historias de Instagram',
          media: [
            ...keyVisual.series.map((item) => img(item.name, item.alt)),
            img('pieza-posteos', 'Lámina con los cuatro posteos de Instagram de la serie gráfica, con sus textos.'),
            img('pieza-historias', 'Lámina con las cuatro historias de Instagram de la serie gráfica.'),
          ],
        },
      ] satisfies Piece[],
    },
    {
      name: 'Activaciones, streaming, creadores y retail media',
      items: [
        {
          n: '11',
          name: 'Kiosco Romance',
          where: 'Acción BTL itinerante; 10 jornadas en plazas y universidades',
          media: [
            img('pieza-kiosco', 'Lámina del Kiosco itinerante: un camión de Romance con kiosco abierto y pantallas LED. 10 jornadas, 63.000 contactos estimados; abril 4, mayo 3 y junio 3 jornadas; en plazas y en universidades.'),
          ],
        },
        {
          n: '12',
          name: 'Dinámica "El Buzón Romance" en Nadie Dice Nada',
          where: 'Luzu TV, semana del 12 de abril',
          media: [img('pieza-ndn', 'Lámina de «El mate pendiente.»: el buzón llega a la mesa de Nadie Dice Nada, los conductores leen la carta en vivo y el reencuentro sucede en el estudio.', 'Figura 26. Acción en Nadie Dice Nada.')],
        },
        {
          n: '13',
          name: 'Acción con Agustín Creevy',
          where: 'YouTube e Instagram; 22 de abril, 20 de mayo y 10 de junio',
          media: [img('pieza-creevy', 'Lámina de la acción con Agustín Creevy: el video en YouTube, los recortes en Instagram y las cifras de su canal.')],
        },
        { n: '14', name: 'Rappi: push y sampling', where: 'Push notifications y muestra con el pedido', media: [img('pieza-rappi', 'Lámina de Rappi: la notificación que invita a pedir, el pedido de Romance 500 g y la bolsa con una muestra de 100 g y una tarjeta para dedicar.')] },
        { n: '15', name: 'Mercado Ads: keywords', where: 'Mercado Libre', media: [img('pieza-mercado-ads', 'Lámina de Mercado Libre: las búsquedas de mate, matera, termo y yerbera, el anuncio de Romance arriba de los resultados y el clic que lleva a la tienda.')] },
      ] satisfies Piece[],
    },
  ],
}

export const allPieces: Piece[] = pieces.groups.flatMap((group) => group.items)

/* 8.2 a 8.4 · Medios ---------------------------------------------------------------- */
export const media = {
  id: 'medios',
  refs: '8.2 · 8.3 · 8.4',
  title: 'Medios.',
  goal: 'Alcanzar al 60% del target (868.506 personas de 21 a 32 años, de NSE C2, C3 y D1, de CABA y GBA) con una frecuencia de 3, lo que suma 180 iGRP, entre el 5 de abril y el 27 de junio de 2027.',
  goalNumbers: [
    { value: '60%', label: 'alcance', sub: 'del target' },
    { value: '3', label: 'frecuencia', sub: 'exposiciones' },
    { value: '180', label: 'iGRP', sub: 'objetivo' },
  ],
  result: { value: '63,2%', text: 'Sin duplicar, los soportes alcanzan al 63,2% del target con 199,7 iGRP, por encima del objetivo general.' },
  systemsLabel: 'Un objetivo por sistema',
  systems: [
    { name: 'ATL', value: '20,2%', text: 'del target, unas 291.700 personas, con "Apagá tu celular" en cine durante las últimas tres semanas de junio (20 iGRP).' },
    { name: 'Digital', value: '53%', text: 'del target, unas 766.000 personas, con una frecuencia de 3 en redes sociales, creadores, streaming y retail media (178 iGRP).' },
    { name: 'BTL primario', value: '12.000', text: 'pruebas de producto: 7.000 mini packs de 100 g en la isla del Buzón Romance y 5.000 en el sampling de Rappi.' },
    { name: 'BTL secundario', value: '31.500', text: 'contactos en góndola en las 140 jornadas de la isla del Buzón Romance en Coto y Jumbo.' },
    { name: 'BTL itinerante', value: '63.000', text: 'contactos con el Kiosco Romance en 10 jornadas en universidades y parques (1,8% del target; 2 iGRP).' },
  ],
  audiencesLabel: 'Tres tipos de audiencia',
  audiences: [
    { name: 'Público objetivo', who: '21 a 32 años', size: '1.447.510', role: 'Todos los KPI se miden acá.' },
    { name: 'Secundaria', who: '33 a 40 años, mismo perfil', size: 'Sin cuantificar', role: 'Compra de reposición del hogar y juntadas familiares.' },
    { name: 'Contacto', who: '16 a 20 años', size: '—', role: 'Futuros consumidores y difusores. La pauta paga no se dirige a menores de 18.' },
  ],
  momentsLabel: 'Tres momentos de consumo',
  moments: [
    {
      name: 'Mate de estudio y trabajo',
      when: 'Lunes a viernes',
      text: 'Es el consumo más frecuente. El 58,4% del target toma mate solo mientras estudia o trabaja frente a una pantalla, y la juntada queda pendiente, que es la deuda que da nombre a la campaña.',
    },
    {
      name: 'Salida y juntada',
      when: 'Viernes a domingo',
      text: 'El mate deja de ser compañía y pasa a ser la excusa para encontrarse. Lo acompañan "Apagá tu celular" en cines, el Kiosco Romance en parques y la pauta en TikTok e Instagram.',
    },
    {
      name: 'Compra y reposición',
      when: 'Cuando se termina la yerba',
      text: 'Romance busca estar en el momento de elección con la BTL "Buzón Romance" y los stoppers en Coto y Jumbo; y Rappi, PedidosYa y Mercado Libre durante la búsqueda.',
    },
  ],
  funnelLabel: 'Embudo de comunicación',
  funnel: [
    { stage: 'Conocer', goal: 'Alcance y frecuencia', supports: 'Instagram, TikTok, YouTube, Luzu, Vorterix, cine, Kiosco Romance', kpi: 'Alcance, frecuencia, recordación' },
    { stage: 'Significar', goal: 'Romance = compartir', supports: 'Dinámica y menciones de Luzu, PNT de Vorterix, Creevy, Sofi Martínez, El Trinche, "Apagá tu celular"', kpi: 'Interacción, vistas completas, búsquedas de "Romance", cartas recibidas en el Buzón y asociación con "compartir"' },
    { stage: 'Probar', goal: 'El producto en mano', supports: 'BTL "Buzón Romance", sampling de Rappi', kpi: 'Pruebas, mails, escaneos del QR' },
    { stage: 'Comprar', goal: 'Aparecer justo cuando buscan', supports: 'Productos patrocinados en Rappi y PedidosYa, Mercado Ads, push de Rappi, stoppers', kpi: 'Clics, ventas atribuidas, ROI' },
  ],
  channelsLabel: 'Racional de medios',
  labels: { why: '¿Por qué el medio?', actions: 'Soportes', value: 'Valor de referencia (neto)', budget: 'Presupuesto' },
  channels: [
    {
      key: 'streaming',
      name: 'Streaming en vivo',
      why: 'Es donde el target mira contenido conversacional en vivo y la marca entra en la charla en lugar de interrumpirla, lo que ayuda a darle significado. Dos canales con públicos distintos suman alcance: Luzu llega al núcleo joven y Vorterix suma público masculino de las edades más altas del rango.',
      actions: [
        'Luzu TV, Nadie Dice Nada (lunes a viernes, 10 a 13 h): la dinámica "El Buzón Romance" en el lanzamiento y dos menciones con zócalo, en mayo y junio.',
        'Vorterix, Paren la Mano (lunes a viernes, 19 a 21 h): tres PNT, una por mes, con clip para redes.',
      ],
      value: 'Mención en Luzu $5.819.000 · dinámica $17.457.000 · PNT en Vorterix $2.909.500',
      budget: '15,7% del neto',
      media: [img('pieza-ndn', 'Lámina de «El mate pendiente.» en Nadie Dice Nada.', 'Pieza 12. Dinámica "El Buzón Romance" en Nadie Dice Nada.')],
    },
    {
      key: 'redes',
      name: 'Redes sociales',
      why: 'Da alcance y frecuencia al menor costo por contacto del plan, con compra por subasta, segmentación por edad y zona, tope de frecuencia y la posibilidad de pausar y mover presupuesto. Según la encuesta, Instagram es la red preferida para recibir comunicación de yerba (45,9%) y donde más marcas descubren (30,3%), seguida por TikTok (15,1%) y YouTube (8,9%).',
      actions: [
        'Instagram: Reels y Stories en video vertical y Partnership Ads con creadores.',
        'TikTok: In-Feed y Spark Ads que potencian los videos de creadores.',
        'YouTube: in-stream saltable antes y durante los videos de Luzu, Vorterix y canales afines.',
      ],
      value: 'CPM de USD 4 en Instagram y USD 3,5 en TikTok · USD 0,02 por vista en YouTube',
      budget: '8,1% del neto',
      media: [
        img('pieza-posteos', 'Lámina con los cuatro posteos de Instagram.', 'Serie gráfica: posteos de Instagram.'),
        img('pieza-historias', 'Lámina con las cuatro historias de Instagram.', 'Serie gráfica: historias de Instagram.'),
      ],
    },
    {
      key: 'creadores',
      name: 'Creadores de contenido',
      why: 'El 60,5% del target descubre marcas por recomendación y el 33% cambiaría de yerba por una. Los tres creadores cubren públicos distintos: deporte y vlogs (Creevy), periodismo y fútbol (Sofi Martínez) y humor (El Trinche). Las mejores piezas se pautan como Partnership Ads o Spark Ads.',
      actions: [
        'Agustín Creevy: una integración en su vlog de YouTube y dos reels.',
        'Sofi Martínez: tres historias de Instagram con link a Romance, una por mes.',
        'El Trinche: dos reels con réplica en TikTok.',
      ],
      value: 'Creevy USD 2.500 la integración y USD 1.000 el reel · Sofi Martínez USD 2.500 la historia · El Trinche USD 2.800 la pieza',
      budget: '11,5% del neto',
      media: [img('pieza-creevy', 'Lámina de la acción con Agustín Creevy.', 'Pieza 13. Acción con Agustín Creevy.')],
    },
    {
      key: 'retail',
      name: 'Retail media digital',
      why: 'Es publicidad dentro de las plataformas donde se compra. Su rol es transformar en venta lo que construyen los otros medios. La persona ve Romance cuando busca yerba, y la venta se puede atribuir.',
      actions: [
        'Mercado Ads: publicaciones patrocinadas en la búsqueda.',
        'Rappi: productos patrocinados, dos push (abril y junio) y 5.000 muestras con postal en los pedidos.',
        'PedidosYa: productos patrocinados en la búsqueda de yerba.',
      ],
      value: 'Mercado Ads $100 por clic · CPM de USD 6 en Rappi y PedidosYa · USD 1.000 por push',
      budget: '7,9% del neto',
      media: [
        img('pieza-rappi', 'Lámina de Rappi: push notifications y sampling.', 'Pieza 14. Rappi: push y sampling.'),
        img('pieza-mercado-ads', 'Lámina de Mercado Libre: keywords.', 'Pieza 15. Mercado Ads: keywords.'),
      ],
    },
    {
      key: 'pdv',
      name: 'Punto de venta y BTL',
      why: 'Es donde más marcas descubre el target (65,5%). La BTL y los stoppers estarán en Coto y Jumbo: la BTL necesita locales grandes, con lugar para una isla con promotora, y un acuerdo con cada cadena.',
      actions: [
        'Isla del Buzón Romance con promotora en Coto y Jumbo, miércoles y jueves: 140 jornadas.',
        'Stoppers con código QR en 70 supermercados, todos los días.',
      ],
      value: 'Espacio $75.000 por jornada · promotora $8.509 por hora · mini pack $460',
      budget: '9,0% del neto',
      media: [vid(videos.armado), img('stand-btl', mailbox.stand.alt, mailbox.standCaption)],
    },
    {
      key: 'kiosco',
      name: 'Vía pública móvil',
      why: 'La publicidad móvil resuelve la principal limitación de la vía pública fija, que no segmenta, porque va a donde está el target. El Kiosco Romance es un camión con estética de foodtruck, brandeado y con pantallas LED, que se estaciona en universidades de CABA y GBA y, los fines de semana, en parques donde se genera la ronda. Como es una acción de contacto directo con el target, el plan la cuenta como BTL.',
      actions: ['10 jornadas: abril 4, mayo 3 y junio 3, en plazas y universidades.', '63.000 contactos estimados.'],
      value: 'USD 1.500 por jornada ($2.362.500)',
      budget: '26,1% del neto, junto con el cine',
      media: [
        img('pieza-kiosco', 'Lámina del Kiosco itinerante.', 'Pieza 11. Kiosco Romance.'),
      ],
    },
    {
      key: 'cine',
      name: 'Cine',
      why: '"Apagá tu celular" es el momento de mayor atención de la sala y encaja con el concepto: soltar el celular para encontrarse. La marca firma ese momento.',
      actions: ['Cinemark y Cinépolis, durante las últimas tres semanas de junio.'],
      value: 'USD 25.002 ($39,4 M)',
      budget: '26,1% del neto, junto con la vía pública',
      media: [vid(videos.cine)],
    },
  ],
  discardedLabel: 'Otros medios evaluados y descartados',
  discarded: [
    { name: 'TV abierta y TV paga', reason: 'Audiencia más adulta, que no se puede segmentar.' },
    { name: 'Audio digital', reason: 'No muestra el envase, clave para una marca que el 65,5% del target descubre en góndola.' },
    { name: 'Gráfica', reason: 'Una página en Clarín cuesta $140,4 M, más de la mitad del neto del plan.' },
    { name: 'Sitios de noticias y programática', reason: 'El target se informa en redes, donde el plan ya pauta.' },
    { name: 'Video a demanda', reason: 'Ni ViX ni Disney+ informan su alcance en el target; YouTube ya cumple esa función.' },
    { name: 'Vía pública fija y estadios', reason: 'Alcance masivo sin segmentación.' },
    { name: 'Pantallas de las sucursales', reason: 'Repetirían el contacto que la BTL ya logra en el mismo local, donde además la persona prueba el producto.' },
    { name: 'Facebook', reason: 'Audiencia más adulta.' },
  ],
}

/* 8.5 · Calendario y medición ------------------------------------------------------------ */
export const calendar = {
  id: 'calendario',
  refs: '6.3.16 · 8.5',
  title: 'Calendario.',
  text: 'El período de la campaña coincide con el inicio de la temporada fría y el ciclo lectivo, cuando el consumo en estudio y trabajo se intensifica.',
  weeks: ['5/4', '12/4', '19/4', '26/4', '3/5', '10/5', '17/5', '24/5', '31/5', '7/6', '14/6', '21/6'],
  months: [
    { name: 'Abril', span: 4 },
    { name: 'Mayo', span: 4 },
    { name: 'Junio', span: 4 },
  ],
  // Semanas activas de cada soporte (1 a 12), según la Tabla 27
  rows: [
    { name: 'Luzu · NDN dinámica', group: 'Streaming', weeks: [2] },
    { name: 'Luzu · NDN menciones', group: 'Streaming', weeks: [6, 10] },
    { name: 'Vorterix · Paren la Mano', group: 'Streaming', weeks: [3, 7, 11] },
    { name: 'Instagram', group: 'Redes', weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
    { name: 'TikTok', group: 'Redes', weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
    { name: 'YouTube', group: 'Redes', weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
    { name: 'Agustín Creevy', group: 'Creadores', weeks: [3, 7, 10] },
    { name: 'Sofi Martínez · historias', group: 'Creadores', weeks: [2, 6, 10] },
    { name: 'El Trinche', group: 'Creadores', weeks: [2, 10] },
    { name: 'Mercado Ads', group: 'Retail media', weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
    { name: 'Rappi · sampling', group: 'Retail media', weeks: [1, 2, 3, 4, 5, 6, 7] },
    { name: 'Rappi · push', group: 'Retail media', weeks: [1, 10] },
    { name: 'Rappi y PedidosYa · patrocinados', group: 'Retail media', weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
    { name: 'BTL Buzón + stoppers', group: 'Punto de venta', weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
    { name: 'Kiosco Romance', group: 'BTL itinerante', weeks: [1, 2, 3, 4, 5, 6, 7, 9, 10, 11] },
    { name: 'Cine · Apagá tu celular', group: 'Cine', weeks: [10, 11, 12] },
  ],
  scrubLabel: 'Semana',
  activeLabel: (n: number) => (n === 1 ? '1 soporte activo' : `${n} soportes activos`),
  roadmapLabel: 'Timings',
  roadmap: [
    { name: 'Planeamiento', when: 'Septiembre a diciembre de 2026', text: 'Brief, desarrollo de ideas y aprobación de la idea creativa.' },
    { name: 'Producción', when: 'Enero a marzo de 2027', text: 'Cotizaciones, producción de piezas y entrega de materiales a los medios.' },
    { name: 'Campaña al aire', when: 'Abril a junio de 2027', text: 'Streaming, pauta digital, creadores y activaciones en simultáneo.', key: true },
    { name: 'Medición', when: 'Marzo y julio de 2027', text: 'Encuesta pre campaña en marzo y encuesta post con informe final en julio.' },
  ],
  measureLabel: 'Medición',
  measure: [
    'El reconocimiento y la asociación se miden con una encuesta pre (marzo) y post (julio) de 400 casos, con un margen de error de ±4,9 puntos al 95% de confianza.',
    'Alcance, frecuencia, vistas y pruebas se revisan cada semana en los informes de Meta, TikTok, Google, Rappi, PedidosYa y Mercado Ads; el cine y el Kiosco Romance, con el reporte de cada proveedor.',
    'Las ventas, con datos mensuales de Gerula durante 12 meses.',
  ],
}

/* 8.1 · Presupuesto ---------------------------------------------------------------------- */
export const investment = {
  id: 'presupuesto',
  refs: '8.1',
  title: 'Presupuesto.',
  totalLabel: 'Presupuesto total',
  total: 315_000_000,
  totalNote: 'Con IVA y comisión de agencia incluidos, en pesos de noviembre de 2026.',
  net: 241_046_832,
  netNote: 'Neto: sin IVA ni comisión. Total: neto × 1,21 (IVA) × 1,08 (comisión de agencia).',
  methodLabel: 'Método principal: objetivo y tarea',
  method: 'Kotler y Keller (2016) lo consideran el método más lógico: se fijan objetivos concretos, se definen las tareas para cumplirlos y se suma el costo de cada una.',
  distributionLabel: 'Reparto por rubro',
  askLabel: 'Preguntarle a Ronda por el reparto',
  items: [
    { label: 'Vía pública y cine', net: 63_002_470, pct: 26.1, total: 82_331_627, detail: 'Kiosco Romance y "Apagá tu celular".' },
    { label: 'Producción', net: 48_209_366, pct: 20.0, total: 63_000_000, detail: 'La producción representa el 20% del neto.' },
    { label: 'Streaming en vivo', net: 37_823_500, pct: 15.7, total: 49_427_750, detail: 'Luzu TV y Vorterix.' },
    { label: 'Creadores de contenido', net: 27_720_000, pct: 11.5, total: 36_224_496, detail: 'Agustín Creevy, Sofi Martínez y El Trinche.' },
    { label: 'Punto de venta y prueba', net: 21_585_040, pct: 9.0, total: 28_207_329, detail: 'BTL "Buzón Romance" y mini packs.' },
    { label: 'Pauta en redes sociales', net: 19_532_975, pct: 8.1, total: 25_525_692, detail: 'Instagram, TikTok y YouTube.' },
    { label: 'Retail media digital', net: 19_041_250, pct: 7.9, total: 24_883_106, detail: 'Mercado Ads, Rappi y PedidosYa.' },
    { label: 'Medición', net: 4_132_231, pct: 1.7, total: 5_400_000, detail: 'Encuesta pre y post campaña.' },
  ],
  calculator: {
    title: '¿Cuándo se paga la campaña?',
    text: 'Si Romance vende un 4% más, Gerula gana unos $193,7 M extra por año (228.000 kg × $850 de margen por kilo).',
    baseKg: 5_700_000,
    incomePerKg: 2832,
    growth: { label: 'Crecimiento de ventas', min: 1, max: 8, step: 0.5, value: 4 },
    margin: { label: 'Margen de contribución', min: 20, max: 40, step: 1, value: 30 },
    outputs: { kg: 'kilos extra por año', profit: 'de ganancia extra por año', year: 'recuperado en el primer año', months: 'para pagar la campaña' },
    scenario: 'Escenario del TIF',
  },
  payback: [
    { value: '$193,7 M', label: 'extra por año si Romance vende un 4% más.' },
    { value: '61%', label: 'de los $315 M se recupera en el primer año.' },
    { value: '20 meses', label: 'para terminar de pagar la campaña, si los consumidores nuevos siguen comprando.' },
  ],
  whyLabel: 'Control con los otros tres métodos',
  why: 'El presupuesto se justifica con la capacidad de inversión de Gerula y los parámetros del sector. Aunque es una inversión significativa, queda por debajo de lo que invierte la industria como porcentaje de ventas. Además, es la primera campaña paga de la marca y su efecto no termina con los 3 meses de campaña: si los nuevos consumidores siguen comprando, la inversión sigue generando retornos (Binet y Field, 2013).',
}

/* Cierre: firma, mandatorios y responsables (6.3.17 y 6.3.18) ----------------------------- */
export const closing = {
  id: 'cierre',
  lines: ['Siempre hay tiempo', 'para un mate.'],
  sub: 'Saldá tu deuda pendiente.',
  mandatoryLabel: 'Mandatorios y legales',
  mandatory: [
    'Logotipo e isotipo de las dos manos en todas las piezas, sin rediseñar el packaging y respetando la paleta del manual de marca. La firma "Tus pasiones. Tu vida. Tu mate." convive con el concepto de campaña sin reemplazarlo.',
    'La comunicación respeta la Ley 24.240 de Defensa del Consumidor y el Decreto 274/2019 de Lealtad Comercial; todo contenido pago se identifica como publicidad.',
  ],
  teamLabel: 'Responsables del proyecto',
  team: [
    { name: 'Andrea Valentina Gutiérrez Pinzón', role: 'Planificación estratégica y medios' },
    { name: 'Agustina Lattanzi', role: 'Dirección creativa y comunicación digital' },
  ],
  authorsCta: 'Las autoras',
}

/* Modo presentación: una escena por lámina, con notas del TIF ------------------------------ */
export const presentation = {
  label: 'Modo presentación',
  exit: 'Volver al brief',
  notesToggle: { show: 'Mostrar notas', hide: 'Ocultar notas' },
  scenes: [
    { id: 'portada', kicker: site.boardTag, title: 'Te debía mucho más que un mate.', notes: [site.title + '.', 'Campaña al aire del ' + site.period + '.'] },
    { id: 'diagnostico', kicker: findings.refs, title: findings.title, notes: [findings.synthesis, findings.campaignType] },
    { id: 'objetivos', kicker: objectives.refs, title: objectives.title, notes: objectives.cards.map((card) => card.text) },
    { id: 'insight', kicker: insight.label, title: insight.line, notes: [insight.lead, insight.keyPoint] },
    { id: 'concepto', kicker: concept.refs, title: concept.name, notes: [concept.text, concept.pieces] },
    { id: 'buzon', kicker: mailbox.refs, title: mailbox.title, notes: [mailbox.text, mailbox.questions[0].a] },
    { id: 'testimoniales', kicker: testimonials.refs, title: testimonials.title, notes: [testimonials.text] },
    { id: 'piezas', kicker: pieces.refs, title: pieces.title, notes: [pieces.text] },
    { id: 'medios', kicker: media.refs, title: media.title, notes: [media.goal, media.result.text] },
    { id: 'presupuesto', kicker: investment.refs, title: '$315.000.000', notes: [investment.method, investment.why] },
    { id: 'cierre', kicker: site.boardTag, title: 'Siempre hay tiempo para un mate.', notes: [closing.sub] },
  ],
}

/* TIF -------------------------------------------------------------------------------------- */
export const tif = {
  label: 'TIF de Publicidad (UADE) · Gutiérrez Pinzón y Lattanzi',
  refPrefix: 'TIF, apartado',
}

/* Contacto --------------------------------------------------------------------------------- */
export const contact = {
  email: 'romanceyerba@gmail.com',
  label: 'Consultas sobre el proyecto',
}

/* Preguntale a Ronda ----------------------------------------------------------------------- */
export const assistant = {
  name: 'Ronda · Asistente del brief',
  subtitle: 'Respuestas basadas en el TIF',
  avatarAlt: 'Ilustración de las dos autoras del TIF.',
  launcher: 'Preguntale a Ronda',
  intro: 'Hola. Respondo con información del TIF y te digo en qué apartado verificarla. ¿Qué querés saber?',
  disclaimer: 'No es un chat con inteligencia artificial: busca entre respuestas redactadas a partir del TIF.',
  placeholder: 'Escribí tu pregunta',
  noMatch: 'No encontré esa información en el TIF.',
  notInThesis: 'El TIF no incluye esa información.',
  redirect: 'Podés escribir a',
  related: 'También puede interesarte',
  refsLabel: 'TIF, apartado',
}

/* Las autoras ------------------------------------------------------------------------------ */
export const authors = {
  title: 'Las autoras del brief',
  intro: 'Responsables del proyecto (apartado 6.3.18 del TIF).',
  people: [
    { name: 'Andrea Valentina Gutiérrez Pinzón', role: 'Planificación estratégica y medios.' },
    { name: 'Agustina Lattanzi', role: 'Dirección creativa y comunicación digital.' },
  ],
  image: { name: 'autoras', alt: 'Ilustración de las dos autoras del proyecto.' } satisfies ImageRef,
  contactLabel: 'Escribinos a',
  close: 'Cerrar',
}

/* Créditos --------------------------------------------------------------------------------- */
export const credits = {
  academic: {
    authors: ['Andrea Gutiérrez Pinzón', 'Agustina Lattanzi'],
    program: 'Licenciatura en Publicidad',
    university: 'Universidad Argentina de la Empresa (UADE)',
    year: '2026',
  },
  disclaimer:
    'Proyecto académico (Trabajo Integrador Final, Licenciatura en Publicidad, UADE). No es un sitio oficial de Yerba Mate Romance ni de Gerula S.A.; las marcas mencionadas pertenecen a sus titulares.',
  brandAssets: 'Romance, su logotipo y su packaging pertenecen a Gerula S.A. y se reproducen con fines académicos.',
  brandUrl: 'https://yerbamateromance.com.ar/',
  photos: 'Fotografías y videos: producción propia de la campaña. Las piezas hechas con inteligencia artificial se indican en el apartado 7.9 del TIF.',
  media: 'Los medios, plataformas y creadores mencionados son propuestas del plan y no implican acuerdos firmados.',
  type: 'Tipografía: Montserrat (Julieta Ulanovsky, SIL Open Font License).',
}
