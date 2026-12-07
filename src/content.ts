/* ==========================================================================
   Brief digital · «El mate que te debo»
   Todos los textos, cifras, fechas e imágenes se editan desde este archivo.
   Fuente: tesis de Publicidad (UADE) de Gutiérrez Pinzón y Lattanzi, versión final
   (capítulos 4 a 8). Cada bloque indica el apartado de la tesis que lo respalda.
   Las imágenes se referencian por nombre (ver scripts/optimize-images.mjs).
   ========================================================================== */
import type { ImageName } from './components/Picture'

export interface ImageRef {
  name: ImageName
  alt: string
}

export const site = {
  campaign: 'El mate que te debo',
  brand: 'Yerba Mate Romance',
  label: 'Brief digital',
  period: '5 de abril al 27 de junio de 2027',
  // Landing de la campaña (apartado 7.5: «utilizada para la campaña»)
  landingUrl: 'https://el-mate-que-te-debo.vercel.app/',
  landingLabel: 'Ver la landing de la campaña',
  logo: { name: 'romance-logo-verde', alt: 'Yerba Mate Romance' } satisfies ImageRef,
  logoLight: { name: 'romance-logo-blanco', alt: 'Yerba Mate Romance' } satisfies ImageRef,
}

export const nav: { label: string; href: string; sections: string[] }[] = [
  { label: 'Diagnóstico', href: '#diagnostico', sections: ['diagnostico', 'marca', 'publico', 'insight'] },
  { label: 'Brief', href: '#objetivos', sections: ['objetivos', 'concepto'] },
  { label: 'La idea', href: '#idea', sections: ['idea', 'piezas'] },
  { label: 'Medios', href: '#medios', sections: ['medios', 'calendario'] },
  { label: 'Inversión', href: '#inversion', sections: ['inversion', 'preguntas', 'cierre'] },
]

/* 0 · Portada (sigue el key visual) ----------------------------------------- */
export const hero = {
  kicker: 'Brief digital · Campaña integral para Yerba Mate Romance',
  headline: 'Te debía mucho más que un mate.',
  // Las tres frases del key visual: el concepto va al centro
  triad: ['Para recuperar un poco', 'El mate que te debo', 'de todo el tiempo que nos perdimos'],
  lede: 'El brief de la campaña: qué encontramos, a quién le hablamos, la idea y el plan de medios. Doce semanas al aire, del 5 de abril al 27 de junio de 2027.',
  cta: { label: 'Leer el brief', href: '#diagnostico' },
  present: 'Modo presentación',
  facts: [
    { value: '12', unit: 'semanas', label: 'al aire, de abril a junio de 2027' },
    { value: '15', unit: 'piezas', label: 'online y offline, con la misma firma' },
    { value: '60%', unit: 'del target', label: 'alcanzado con una frecuencia de 3' },
    { value: '$315', unit: 'millones', label: 'inversión total con IVA y comisión' },
  ],
  // El sillón se llena: la misma escena del set de la campaña, de vacío a compartido
  slides: [
    { name: 'sillon-vacio', alt: 'El set de la campaña: un sillón Chesterfield vacío sobre una alfombra, con un paquete de Romance en un cubo al costado.' },
    { name: 'sillon-amigas', alt: 'Dos amigas se ríen sentadas en el sillón; una sostiene el mate.' },
    { name: 'sillon-madre-hija', alt: 'Dos mujeres de distintas generaciones comparten un mate en el sillón, junto al paquete de Romance.' },
    { name: 'sillon-padre-hijo', alt: 'Un padre le alcanza un mate a su hijo, que sostiene una carta, en el sillón del set.' },
  ] satisfies ImageRef[],
  slidesCaption: 'El sillón se llena',
  scrollHint: 'Seguí bajando: el sillón se llena',
  // Cada paso del scroll suma gente al sillón. Las frases son las del sistema gráfico de la campaña.
  steps: [
    { headline: 'El mate que te debo.', triad: null as string[] | null },
    { headline: 'Sin darme cuenta, fui dejando pasar los días sin verte.', triad: ['Por los recuerdos que vivimos', 'El mate que te debo', 'y los que nos quedan por vivir'] },
    { headline: 'Siempre hay tiempo para un mate.', triad: ['Por las historias que nos unen', 'El mate que te debo', 'y todas las que nos quedan por vivir'] },
    { headline: 'Te debía mucho más que un mate.', triad: ['Para recuperar un poco', 'El mate que te debo', 'de todo el tiempo que nos perdimos'] },
  ],
}

/* 1 · Diagnóstico ----------------------------------------------------------- */
export const findings = {
  id: 'diagnostico',
  number: '01',
  eyebrow: 'El diagnóstico',
  title: 'El hábito cambió. Compartir sigue valiendo.',
  text: 'El mate se toma cada vez más a solas, pero compartirlo conserva su significado. Lo que se perdió son las ocasiones.',
  explorerLabel: 'Adiviná el dato',
  explorerIntro: 'Mové la perilla con tu apuesta y mirá cuánto da la encuesta.',
  guess: { cta: 'Ver el dato', again: 'Probar de nuevo', hit: '¡Le pegaste!', low: 'Te quedaste corto.', high: 'Te pasaste.', yours: 'Tu apuesta', real: 'La encuesta' },
  stats: [
    {
      tab: 'Cómo tomamos',
      question: 'De cada 100 personas que toman mate todas las semanas, ¿cuántas lo toman más veces solas que acompañadas?',
      display: '59,7%',
      value: 59.7,
      label: 'De quienes toman mate cada semana, lo toma más veces solo que acompañado.',
      base: 'Base: toman mate al menos una vez por semana (n = 315 de 403).',
      explanation:
        'El mate sigue siendo diario para el 48,1%, pero predomina a solas: en la última ocasión, el 34,3% estaba solo y el 58,4% trabajaba o estudiaba.',
      refs: ['4.2'],
    },
    {
      tab: 'Qué significa compartir',
      question: 'De cada 100 encuestados, ¿cuántos creen que compartir mate genera cercanía y confianza?',
      display: '81,6%',
      value: 81.6,
      label: 'Considera que compartir mate genera cercanía y confianza.',
      base: 'Base: grado de acuerdo, escala de 1 a 5 (promedio 4,25).',
      explanation:
        'Lo piensa también el 77,1% de quienes toman mate mayormente solos: el hábito se individualizó, el significado no.',
      refs: ['4.2', '4.4'],
    },
    {
      tab: 'Dónde está la oportunidad',
      question: 'De cada 100 encuestados, ¿cuántos no conocen Romance?',
      display: '69%',
      value: 69,
      label: 'No conoce Romance.',
      base: 'Base: reconocimiento entre catorce marcas (n = 403).',
      explanation:
        'Solo el 15,6% la reconoce y el 3,0% la consume; entre los 16 y 24 años el desconocimiento llega al 81%. Es un problema de notoriedad, no de imagen.',
      refs: ['4.2'],
    },
  ],
  conclusionsTitle: 'Cuatro conclusiones',
  conclusions: [
    { title: 'El hábito se individualizó.', text: 'Pero ocho de cada diez siguen asociando compartir mate con cercanía.' },
    { title: 'La categoría habla del encuentro.', text: 'Pero no donde el encuentro sucede hoy: el streaming en vivo está vacante.' },
    { title: 'Romance tiene el significado.', text: 'Lo lleva en su nombre y su packaging, pero el 69% no la conoce.' },
    { title: 'El producto decide.', text: 'Se elige por sabor y se descubre en la góndola: la prueba construye preferencia.' },
  ],
  method: {
    summary: 'Cómo se hizo la investigación',
    items: [
      'Encuesta digital del 25 de agosto al 6 de septiembre de 2026, con 403 respuestas válidas.',
      'Muestra no probabilística por conveniencia, difundida en redes y por reenvío. Describe a las personas encuestadas, no a toda la población.',
      'Entrevista en profundidad a Rosario Estrada, psicóloga clínica, el 9 de septiembre de 2026.',
    ],
  },
  refs: ['4.1', '4.2', '6.1'],
}

/* 2 · La marca ---------------------------------------------------------------- */
export const brand = {
  id: 'marca',
  number: '02',
  eyebrow: 'La marca y el producto',
  title: 'Romance ya habla de vínculos. Falta que se note.',
  text: 'Romance lleva el encuentro en su nombre, su historia y el isotipo de las dos manos. La campaña amplía ese significado, hoy asociado a la pareja, hacia amigos, familia y compañeros.',
  anchors: [
    { label: 'Nombre', text: 'Una palabra que ya habla de vínculo.' },
    { label: 'Historia', text: 'Una familia yerbatera en Misiones desde 1900.' },
    { label: 'Isotipo', text: 'Dos manos que sostienen dos mates.' },
  ],
  associationsTitle: 'Qué palabras asocian con Romance',
  associations: [
    { label: 'Amor o pareja', value: 66.7, display: '66,7%' },
    { label: 'Cercanía y calidez', value: 38, display: '38,0%' },
    { label: 'Familia', value: 22.8, display: '22,8%' },
    { label: 'Compartir', value: 21.1, display: '21,1%' },
  ],
  associationsNote: 'Pregunta de respuesta múltiple (n = 403).',
  product: {
    image: {
      name: 'romance-tradicional',
      alt: 'Envase de Yerba Mate Romance Tradicional con su medallón de dos manos que sostienen dos mates.',
    } satisfies ImageRef,
    name: 'Romance Tradicional',
    formats: '500 g y 1 kg',
    facts: [
      { value: '7,6%', label: 'más accesible que el promedio de la categoría ($4.800 frente a $5.192 por kilo).' },
      { value: '55,1%', label: 'del mercado interno se vende en 500 g; el kilo es el formato de la compra compartida.' },
    ],
    benefits: [
      { label: 'Beneficio funcional', text: 'Rendimiento.' },
      { label: 'Beneficio emocional', text: 'El gesto de ofrecer y ser recibido.' },
    ],
  },
  signature: 'La firma de la marca, «Tus pasiones. Tu vida. Tu mate.», convive con el concepto de campaña.',
  refs: ['3.2', '4.2', '6.3.4', '6.3.17'],
}

/* 3 · El público ------------------------------------------------------------ */
export const audience = {
  id: 'publico',
  number: '03',
  eyebrow: 'El público',
  title: 'Toma mate solo. Cuando le ofrecen, dice que sí.',
  text: 'Adultos jóvenes de 21 a 32 años de CABA y GBA, de nivel C2, C3 y D1, que ya deciden y pagan su propia yerba. Toman mate mientras estudian o trabajan frente a una pantalla.',
  figures: [
    { value: '1.447.510', label: 'personas forman el target: 21 a 32 años, AMBA, C2, C3 y D1, que toman mate cada semana.' },
    { value: '58,4%', label: 'estaba estudiando o trabajando en su última ocasión de mate.' },
    { value: '40,9%', label: 'de quienes casi no toman mate lo tomaría si alguien se lo ofreciera.' },
  ],
  clustersTitle: 'Dos grupos, el mismo hábito',
  clusters: [
    { range: '21 a 27', name: 'Ceba solo en la facu', aim: 'Se busca la prueba' },
    { range: '28 a 32', name: 'Recién independizado', aim: 'Se busca la adopción' },
  ],
  audiencesTitle: 'Tres audiencias',
  audiences: [
    { name: 'Público objetivo', who: '21 a 32 años', role: 'Todos los KPI se miden acá.' },
    { name: 'Secundaria', who: '33 a 40 años', role: 'Compra de reposición del hogar y juntadas familiares.' },
    { name: 'De contacto', who: '16 a 20 años', role: 'Futuros consumidores. La pauta paga no se dirige a menores de 18.' },
  ],
  momentsTitle: 'Tres momentos de consumo',
  moments: [
    {
      name: 'Estudio y trabajo',
      when: 'Lunes a viernes',
      text: 'El mate de todos los días, a solas frente a la pantalla. La juntada queda pendiente: es la deuda que da nombre a la campaña.',
      media: 'Luzu a la mañana, Vorterix a la tarde y noche, YouTube y el Kiosco Romance en universidades.',
    },
    {
      name: 'Salida y juntada',
      when: 'Viernes a domingo',
      text: 'El mate deja de ser compañía y pasa a ser la excusa para encontrarse.',
      media: '«Apagá tu celular» en cines, el Kiosco Romance en parques, TikTok e Instagram.',
    },
    {
      name: 'Compra y reposición',
      when: 'Cuando se termina la yerba',
      text: 'Romance busca estar en el momento de elegir.',
      media: 'El Buzón Romance y los stoppers en Coto y Jumbo; Rappi, PedidosYa y Mercado Libre.',
    },
  ],
  refs: ['6.3.5', '6.3.6', '8.3.1', '8.3.2'],
}

/* 4 · El insight ------------------------------------------------------------ */
export const insight = {
  id: 'insight',
  number: '04',
  eyebrow: 'El insight',
  lines: ['Nadie rechaza un mate', 'cuando se lo ofrecen.'],
  marked: 'El mate no perdió deseo, perdió ocasiones.',
  bridge: 'Todos dicen que sí a la juntada, pero la juntada pasa cada vez menos. La campaña no tiene que convencer de que compartir vale la pena: tiene que dar una excusa para hacerlo.',
  image: { name: 'sillon-vacio', alt: 'El sillón del set de la campaña, vacío.' } satisfies ImageRef,
  excusesTitle: 'Antes de seguir: tachá las excusas que más usás.',
  excuses: [
    'Tenemos que juntarnos.',
    'La semana que viene, sin falta.',
    'Cuando Mercurio deje de estar retrógrado.',
    'Cuando termine los parciales.',
    'Te escribo y arreglamos.',
    'Ando a mil, pero ya nos vemos.',
  ],
  excusesLeft: (n: number) => (n === 1 ? 'Te queda 1 excusa.' : `Te quedan ${n} excusas.`),
  excusesDone: ['Sin excusas.', 'Saldá tu deuda pendiente.'],
  excusesAll: 'Tacharlas todas',
  excusesReset: 'Volver a empezar',
  refs: ['6.3.10', '7.2'],
}

/* 5 · Objetivos: ¿por qué hacemos este brief? -------------------------------- */
export const objectives = {
  id: 'objetivos',
  number: '05',
  eyebrow: '¿Por qué hacemos este brief?',
  title: 'Cuatro objetivos, una misma cuenta.',
  cards: [
    {
      tag: 'Marketing',
      value: '+4%',
      text: 'Aumentar un 4% el consumo de Romance entre personas de 21 a 32 años del AMBA, en el año posterior al lanzamiento de la campaña.',
      detail: 'Unos 228.000 kilos más sobre los 5,7 millones vendidos en 2025.',
      refs: ['6.3.1', '8.1.2'],
    },
    {
      tag: 'Job to be done',
      value: 'La ronda',
      text: 'Posicionar a Romance, a través de la comunicación orientada a jóvenes adultos, como la yerba de elección para el ritual de la ronda de mate.',
      detail: null as string | null,
      refs: ['6.3.2'],
    },
    {
      tag: 'Comunicación',
      value: '60%',
      text: 'Dar a conocer Romance como una herramienta de relacionamiento social (lubricante social) al 60% del target, entre el 5 de abril y el 27 de junio de 2027.',
      detail: '868.506 de 1.447.510 personas.',
      refs: ['6.3.3'],
    },
    {
      tag: 'Medios',
      value: '180 iGRP',
      text: 'Alcanzar al 60% del target con una frecuencia de 3 en las doce semanas de campaña.',
      detail: 'Sin duplicar, el plan llega al 63,2% con 199,7 iGRP.',
      refs: ['8.2'],
    },
  ],
  systemsTitle: 'Un objetivo por sistema',
  systems: [
    { name: 'ATL', value: '21,6%', text: 'del target (unas 313.000 personas) con el cine y el Kiosco Romance. 22 iGRP.' },
    { name: 'Digital', value: '53%', text: 'del target (unas 766.000 personas), con frecuencia 3, en redes, creadores, streaming y retail media. 178 iGRP.' },
    { name: 'BTL primario', value: '12.000', text: 'pruebas de producto: 7.000 mini packs en las islas del Buzón Romance y 5.000 con Rappi.' },
    { name: 'BTL secundario', value: '31.500', text: 'contactos en góndola en las 140 jornadas de Coto y Jumbo.' },
  ],
  changeTitle: 'El cambio que buscamos',
  change: [
    {
      today: 'No registra Romance, o la ve como «una yerba más» o «algo de pareja».',
      target: 'La asocia con compartir por sobre «una yerba más».',
    },
    {
      today: 'Elige por sabor y suavidad en la góndola, más por los atributos que por la marca.',
      target: 'Prueba Romance y la elige en la próxima compra.',
    },
    {
      today: 'Comparte solo cuando otro propone; cuando le ofrecen, acepta.',
      target: 'Toma la iniciativa: ofrece un mate y salda la deuda pendiente.',
    },
  ],
  changeLabels: { today: 'Hoy', target: 'Después de la campaña' },
  measure: {
    summary: 'Cómo se mide',
    items: [
      'Reconocimiento y asociación: encuesta pre (marzo) y post (julio) de 400 casos, con un margen de error de ±4,9 puntos al 95% de confianza.',
      'Alcance, frecuencia, vistas y pruebas: informes semanales de Meta, TikTok, Google, Rappi, PedidosYa y Mercado Ads; el cine y el Kiosco Romance, con el reporte de cada proveedor.',
      'Ventas: datos mensuales de Gerula durante 12 meses.',
    ],
  },
  refs: ['6.3.1', '6.3.3', '6.3.7', '6.3.8', '8.2', '8.5.2'],
}

/* 6 · El concepto ----------------------------------------------------------- */
export const concept = {
  id: 'concepto',
  number: '06',
  eyebrow: 'El concepto',
  title: 'El mate que te debo.',
  origin: '«Te debo unos mates» es la frase con la que todos postergamos a alguien sin soltarlo.',
  text: 'El concepto convierte cada encuentro pendiente en una deuda, y a Romance en la forma de saldarla. No habla del mate como bebida, sino del tiempo que se le debe a un amigo, a una abuela o a un padre. Todas las piezas terminan igual: alguien aparece con un mate cebado y la deuda queda saldada.',
  signature: ['Siempre hay tiempo para un mate.', 'Saldá tu deuda pendiente.'],
  signatureLabel: 'La firma de todas las piezas',
  keyPointLabel: 'Lo más importante a comunicar',
  keyPoint: 'Ofrecer un mate es la forma más simple de estar con alguien. Romance es la yerba para hacerlo.',
  reasonTitle: 'Por qué es creíble',
  reasons: [
    { title: 'La marca ya lo dice.', text: 'El nombre y el isotipo de las dos manos comunican el gesto de compartir desde el paquete.' },
    { title: 'Se puede probar.', text: 'Su sabor suave reduce el «no sé si me va a gustar», y la campaña entrega 12.000 muestras de 100 g para pagar la deuda con Romance.' },
    { title: 'Es accesible.', text: 'Cuesta un 7,6% menos que el promedio de la categoría: ofrecer un mate no es un gasto.' },
  ],
  reasonNote: 'El primer argumento hace creíble el mensaje; los otros dos hacen posible la acción. Los testimoniales construyen el significado y las muestras lo convierten en prueba (Binet y Field, 2013).',
  toneTitle: 'Tono',
  tone: 'Romance habla como quien ofrece un mate: de vos, en coloquial argentino y dando por hecho que el otro va a decir que sí.',
  registers: [
    {
      name: 'Humor de observación',
      use: 'para instalar el problema',
      text: 'El «tenemos que juntarnos» que nunca se concreta, o esperar a «que Mercurio deje de estar retrógrado».',
    },
    {
      name: 'Emoción contenida',
      use: 'para resolverlo',
      text: 'Personas que leen una carta y se reencuentran, con pausas y sonrisas, sin dramatizar ni forzar el llanto.',
    },
  ],
  donts: ['No juzga a quien toma mate solo.', 'No explica por qué compartir es bueno.', 'No cae en la nostalgia por la ronda de antes.'],
  bill: {
    title: 'La cuenta pendiente',
    text: 'El concepto, en una cuenta: poné un nombre, mové la perilla y mirá todo lo que se perdieron.',
    nameLabel: '¿A quién le debés un mate?',
    namePlaceholder: 'Mili',
    sinceLabel: 'No se ven desde hace',
    header: 'Cuenta pendiente',
    table: 'Romance · Mesa para 2',
    total: 'Total a pagar',
    totalValue: '1 mate',
    footer: ['Te debía mucho más que un mate.', 'Por suerte se paga con uno.'],
    note: 'Juego de la landing de la campaña: las cuentas son en broma, la deuda es en serio.',
  },
  refs: ['6.3.11', '7.2', '7.3', '7.4'],
}

/* 7 · La idea: el Buzón Romance ---------------------------------------------- */
export const idea = {
  id: 'idea',
  number: '07',
  eyebrow: 'La idea creativa',
  title: 'El Buzón Romance.',
  text: 'En supermercados, en la calle y en apps de delivery, cualquiera puede escribirle una carta a alguien a quien le debe un mate. La carta es la excusa; la muestra, la prueba de producto.',
  steps: [
    { title: 'Escribís la carta', text: 'En la isla del Buzón Romance, para alguien a quien le debés un mate.' },
    { title: 'Te llevás la yerba', text: 'A cambio de tu mail, un mini pack de Romance de 100 g para saldar la deuda.' },
    { title: 'La carta se vuelve campaña', text: 'De las cartas salen los testimoniales, la dinámica en Nadie Dice Nada y el videocaso.' },
  ],
  whereTitle: 'Dónde está el buzón',
  where: [
    { place: 'En el súper', name: 'Islas en Coto y Jumbo', text: 'Con promotora, miércoles y jueves en el AMBA: 140 jornadas entre abril y junio.' },
    { place: 'En la góndola', name: 'Stoppers con QR', text: 'Todos los días, en 70 supermercados.' },
    { place: 'En la calle', name: 'Kiosco Romance', text: 'Un camión con pantallas LED: 10 jornadas en universidades y parques.' },
    { place: 'En casa', name: 'Rappi Turbo', text: 'La muestra llega con el pedido, junto a una postal para dedicar.' },
  ],
  postcard: {
    title: 'Probá el buzón',
    text: 'Escribile a alguien a quien le debés un mate y echala al buzón. Así funciona en la isla del súper.',
    to: 'Para',
    toPlaceholder: 'Mi abuela',
    since: 'Te lo debo desde',
    sinceOptions: ['las vacaciones', 'el cumple', 'que empezó la facu', 'el año pasado', 'siempre'],
    message: 'Tu carta',
    tones: [
      { name: 'Tierno', text: 'Te extraño más de lo que te digo. Pongo el agua y vos traés las historias.' },
      { name: 'Gracioso', text: 'Ya pasaron tantos «tenemos que vernos» que nos debemos un termo entero.' },
      { name: 'Directo', text: 'Basta de audios de cuatro minutos. Este sábado, mate. Yo cebo.' },
    ],
    write: 'Escribila por mí:',
    send: 'Echar al buzón',
    sent: '¡Ya está en el buzón!',
    sentText: 'En la isla, a cambio de tu mail, te llevás un mini pack de Romance de 100 g para saldar la deuda.',
    again: 'Escribir otra',
    counter: (n: number) => (n === 0 ? 'Buzón vacío: escribí la primera' : n === 1 ? '1 carta en el buzón' : `${n} cartas en el buzón`),
    privacy: 'No se guarda nada: la carta queda en tu pantalla.',
  },
  numbers: [
    { value: '12.000', label: 'muestras de 100 g' },
    { value: '140', label: 'jornadas de isla' },
    { value: '70', label: 'supermercados' },
    { value: '10', label: 'jornadas del Kiosco' },
  ],
  kiosk: {
    image: {
      name: 'kiosco',
      alt: 'Boceto del Kiosco Romance: un camión color crema con un kiosco de madera lleno de paquetes de Romance, dos pantallas LED con los testimoniales y jóvenes haciendo fila.',
    } satisfies ImageRef,
    caption: 'Kiosco Romance: boceto producido con inteligencia artificial a partir del key visual.',
  },
  refs: ['7.5', '7.9', '8.2', '8.4.6', '8.4.7'],
}

/* 8 · Key visual y piezas --------------------------------------------------- */
export const pieces = {
  id: 'piezas',
  number: '08',
  eyebrow: 'Key visual y piezas',
  title: 'Un set, una paleta, una firma.',
  text: 'El key visual es la base del sistema gráfico: define la jerarquía de los textos, el logo por encima del paquete, las mayúsculas y el punto final en los titulares, la tipografía y la luz cálida.',
  keyVisual: {
    name: 'key-visual',
    alt: 'Key visual de la campaña: un padre y su hijo comparten un mate en un sillón Chesterfield. Arriba, el logo de Romance y el titular «Te debía mucho más que un mate.»; al centro, «El mate que te debo», entre «Para recuperar un poco» y «de todo el tiempo que nos perdimos».',
  } satisfies ImageRef,
  keyVisualCaption: 'Key visual. Fotografía tomada en la producción de los testimoniales.',
  rules: [
    { label: 'Titular', text: 'En rojo, en mayúsculas y con punto final.' },
    { label: 'Concepto', text: 'En verde y al centro, entre dos frases que cambian según la gráfica.' },
    { label: 'Color', text: 'Rojo y verde del paquete, según el manual de marca.' },
    { label: 'Set', text: 'El sillón, los cubos y la alfombra se repiten en gráficas, testimoniales, cine y Kiosco.' },
  ],
  storiesTitle: 'Los testimoniales',
  storiesText: 'Alguien responde una pregunta frente a cámara, lee en voz alta una carta y, detrás, aparece quien la escribió con un mate recién preparado. Abrí la carta.',
  openLetter: 'Abrir la carta',
  closeLetter: 'Volver a cerrar',
  appears: 'Detrás aparece',
  stories: [
    {
      name: 'Amistad',
      people: 'Juli y Andy',
      reader: 'Juli',
      writer: 'Andy',
      question: '¿Tenés algún amigo con el que antes te veías muchísimo y ahora casi nada?',
      letter: 'Sin darme cuenta fui dejando pasar los días sin verte.',
      image: { name: 'sillon-amigas', alt: 'Dos amigas se ríen sentadas en el sillón; una sostiene el mate.' } satisfies ImageRef,
    },
    {
      name: 'Abuela y nieta',
      people: 'Liliana y Mikaela',
      reader: 'Liliana',
      writer: 'Mikaela',
      question: '¿Sentís que últimamente compartís poco tiempo con tus nietos?',
      letter: 'No quiero que se me pase más tiempo sin disfrutarte.',
      image: { name: 'sillon-madre-hija', alt: 'Dos mujeres de distintas generaciones comparten un mate en el sillón.' } satisfies ImageRef,
    },
    {
      name: 'Padre e hijo',
      people: 'Facundo y Guillermo',
      reader: 'Facundo',
      writer: 'Guillermo',
      question: '¿Sentís que compartís suficiente tiempo con tu papá?',
      letter: 'Siempre voy a tener ganas de pasar un rato juntos.',
      image: { name: 'sillon-padre-hijo', alt: 'Un padre le alcanza un mate a su hijo, que sostiene una carta.' } satisfies ImageRef,
    },
  ],
  listTitle: 'Las 15 piezas',
  groups: [
    {
      name: 'Audiovisuales y gráficas',
      items: [
        { n: '1', name: 'Video de lanzamiento', where: 'YouTube, Instagram y TikTok · abril' },
        { n: '2', name: 'Video de armado «Buzón Romance»', where: 'YouTube y redes' },
        { n: '3–5', name: 'Testimoniales', where: 'Amistad, abuela y nieta, padre e hijo' },
        { n: '6', name: 'Spot de cine «Apagá tu celular»', where: 'Cinemark y Cinépolis · junio' },
        { n: '7–10', name: 'Serie gráfica', where: 'Con el sistema del key visual' },
      ],
    },
    {
      name: 'Activaciones, streaming, creadores y retail media',
      items: [
        { n: '11', name: 'Kiosco Romance', where: 'Vía pública móvil · 10 jornadas' },
        { n: '12', name: 'Dinámica «El Buzón Romance»', where: 'Nadie Dice Nada (Luzu TV) · semana del 12 de abril' },
        { n: '13', name: 'Acción con Agustín Creevy', where: 'YouTube e Instagram · 22/4, 20/5 y 10/6' },
        { n: '14', name: 'Rappi: push y sampling', where: 'Mini pack y postal con el pedido' },
        { n: '15', name: 'Mercado Ads: keywords', where: '«yerba», «yerba mate», «mate»' },
      ],
    },
  ],
  aiNote: 'Algunas piezas, como el Kiosco y la isla del supermercado, se produjeron con inteligencia artificial generativa, siempre a partir del key visual.',
  refs: ['7.6', '7.7', '7.8', '7.9'],
}

/* 9 · Medios ---------------------------------------------------------------- */
export const media = {
  id: 'medios',
  number: '09',
  eyebrow: 'Estrategia de medios',
  title: 'Ir donde está el target, no donde comunica la categoría.',
  text: 'El plan evita los medios saturados, como la TV, y va donde la yerba casi no comunica: streaming, creadores, retail media y punto de venta. Cada medio cumple un paso del embudo.',
  funnelTitle: 'El embudo',
  funnel: [
    {
      stage: 'Conocer',
      goal: 'Alcance y frecuencia',
      supports: 'Instagram, TikTok, YouTube, Luzu, Vorterix, cine y Kiosco Romance',
      kpi: 'Alcance, frecuencia y recordación',
    },
    {
      stage: 'Significar',
      goal: 'Romance = compartir',
      supports: 'Dinámica y menciones de Luzu, PNT de Vorterix, Creevy, Sofi Martínez, El Trinche y «Apagá tu celular»',
      kpi: 'Interacción, vistas completas, búsquedas de «Romance», cartas recibidas y asociación en la encuesta post',
    },
    {
      stage: 'Probar',
      goal: 'El producto en la mano',
      supports: 'BTL «Buzón Romance» y sampling de Rappi',
      kpi: 'Pruebas, mails y escaneos del QR',
    },
    {
      stage: 'Comprar',
      goal: 'Aparecer justo cuando buscan',
      supports: 'Productos patrocinados en Rappi y PedidosYa, Mercado Ads, push de Rappi y stoppers',
      kpi: 'Clics, ventas atribuidas y retorno',
    },
  ],
  weekTitle: 'Una semana del target con Romance',
  weekText: 'Elegí un momento y mirá dónde lo encuentra la campaña.',
  week: [
    { day: 'Lunes', time: '10:30', scene: 'Estudia con el mate al lado de la compu.', medium: 'Luzu TV', touch: 'En Nadie Dice Nada leen cartas del Buzón Romance en vivo.', stage: 'Significar' },
    { day: 'Martes', time: '13:15', scene: 'Scrollea en el almuerzo.', medium: 'Instagram y TikTok', touch: 'Un reel de Agustín Creevy y la pauta de la campaña, con tope de 3 impactos.', stage: 'Conocer' },
    { day: 'Miércoles', time: '18:40', scene: 'Pasa por el súper a la vuelta.', medium: 'Coto o Jumbo', touch: 'En la isla del Buzón Romance escribe su carta y se lleva un mini pack de 100 g.', stage: 'Probar' },
    { day: 'Jueves', time: '20:10', scene: 'Vuelve a casa después de trabajar.', medium: 'Vorterix', touch: 'Una PNT en Paren la Mano, con clip para redes.', stage: 'Significar' },
    { day: 'Viernes', time: '22:00', scene: 'Se le terminó la yerba.', medium: 'Rappi y PedidosYa', touch: 'Busca «yerba» y Romance aparece primera; con la muestra llega una postal para dedicar.', stage: 'Comprar' },
    { day: 'Sábado', time: '17:00', scene: 'Está en el parque con amigos.', medium: 'Kiosco Romance', touch: 'El camión con pantallas LED se estaciona donde se arma la ronda.', stage: 'Conocer' },
    { day: 'Domingo', time: '21:30', scene: 'Va al cine (en junio).', medium: 'Cinemark y Cinépolis', touch: '«Apagá tu celular», firmado por Romance: soltar el celular para encontrarse.', stage: 'Significar' },
  ],
  channelsTitle: 'Siete medios, un rol cada uno',
  channelsIntro: 'Elegí un medio para ver qué se hace, cuánto cuesta y por qué entra en el plan.',
  labels: { actions: 'Qué se hace', why: 'Por qué', value: 'Valor de referencia (neto)', budget: 'Rubro en el presupuesto' },
  channels: [
    {
      key: 'streaming',
      name: 'Streaming en vivo',
      role: 'Conocer y significar',
      lead: 'La marca entra en la charla en lugar de interrumpirla.',
      actions: [
        'Luzu TV · Nadie Dice Nada (lunes a viernes, 10 a 13 h): una dinámica «El Buzón Romance» en el lanzamiento y dos menciones con zócalo, en mayo y junio.',
        'Vorterix · Paren la Mano (lunes a viernes, 19 a 21 h): tres PNT, una por mes, con clip para redes.',
      ],
      why: 'Es donde el target mira contenido conversacional en vivo. Luzu llega al núcleo joven (95,3 M de vistas en octubre de 2026) y Vorterix suma público masculino de las edades más altas, después de estudiar o trabajar.',
      value: 'Mención en Luzu $5.819.000 · dinámica $17.457.000 · PNT en Vorterix $2.909.500',
      budget: '15,7% del neto',
      refs: ['8.4.1'],
    },
    {
      key: 'redes',
      name: 'Redes sociales',
      role: 'Alcance y frecuencia',
      lead: 'El menor costo por contacto del plan, con tope de 3 impactos por persona.',
      actions: [
        'Instagram: Reels y Stories en video vertical y Partnership Ads con creadores. 1,92 M de impresiones.',
        'TikTok: In-Feed y Spark Ads que potencian los videos de creadores. 900.000 impresiones.',
        'YouTube: in-stream saltable antes y durante los videos de Luzu, Vorterix y canales afines. 248.000 impresiones.',
      ],
      why: 'Compra por subasta, segmentación por edad y zona, y la posibilidad de pausar y mover presupuesto. Instagram es la red preferida para recibir comunicación de yerba (45,9%).',
      value: 'CPM de USD 4 en Instagram y USD 3,5 en TikTok · USD 0,02 por vista en YouTube',
      budget: '8,1% del neto',
      refs: ['8.4.2'],
    },
    {
      key: 'creadores',
      name: 'Creadores de contenido',
      role: 'Significar con recomendación',
      lead: 'Tres creadores, tres públicos distintos.',
      actions: [
        'Agustín Creevy (deporte y vlogs): una integración en su vlog de YouTube en mayo y dos reels, en abril y junio.',
        'Sofi Martínez (periodismo y fútbol): tres historias de Instagram con link a Romance, una por mes.',
        'El Trinche (humor): dos reels con réplica en TikTok, en abril y junio.',
      ],
      why: 'El 60,5% descubre marcas por recomendación y el 33% cambiaría de yerba por una. Las mejores piezas se pautan como Partnership Ads o Spark Ads.',
      value: 'Creevy USD 2.500 la integración y USD 1.000 el reel · Sofi Martínez USD 2.500 la historia · El Trinche USD 2.800 la pieza',
      budget: '11,5% del neto',
      refs: ['8.4.3'],
    },
    {
      key: 'retail',
      name: 'Retail media digital',
      role: 'Comprar',
      lead: 'Romance aparece cuando la persona busca yerba, y la venta se puede atribuir.',
      actions: [
        'Mercado Ads: publicaciones patrocinadas con «yerba», «yerba mate» y «mate» (unos 52.600 clics).',
        'Rappi: productos patrocinados (300.000 impresiones), dos push (abril y junio) y 5.000 muestras con postal en los pedidos, en abril y mayo.',
        'PedidosYa: productos patrocinados en la búsqueda de yerba (300.000 impresiones).',
      ],
      why: 'Es publicidad dentro de las plataformas donde se compra: transforma en venta lo que construyen los otros medios.',
      value: 'Mercado Ads $100 por clic · CPM de USD 6 en Rappi y PedidosYa · USD 1.000 por push',
      budget: '7,9% del neto',
      refs: ['8.4.5'],
    },
    {
      key: 'pdv',
      name: 'Punto de venta y BTL',
      role: 'Probar',
      lead: 'La isla del Buzón Romance, a metros de la góndola.',
      actions: [
        'Islas con promotora en 70 supermercados de Coto y Jumbo, miércoles y jueves: 140 jornadas y 7.000 pruebas.',
        'Stoppers con el concepto y un QR en los mismos 70 supermercados, todos los días.',
      ],
      why: 'El 65,5% del target descubre marcas en el punto de venta. Coto y Jumbo venden el espacio a través de Coto Media y Cencosud Media, y tienen locales con lugar para una isla.',
      value: 'Espacio $75.000 por jornada · promotora $8.509 por hora · mini pack $460',
      budget: '9,0% del neto',
      refs: ['8.4.6'],
    },
    {
      key: 'via-publica',
      name: 'Vía pública móvil',
      role: 'Conocer',
      lead: 'El Kiosco Romance va a donde está el target.',
      actions: [
        'Un camión con estética de foodtruck y dos pantallas LED de 3 × 2 m.',
        '10 jornadas: seis universidades de CABA y GBA y cuatro tardes de fin de semana en parques. Unos 6.300 contactos por jornada.',
      ],
      why: 'Corrige la crítica de la vía pública fija, que no segmenta: va a las universidades en horario de entrada y salida y a los parques donde se arma la ronda.',
      value: 'USD 1.500 por jornada ($2.362.500)',
      budget: '26,1% del neto, junto con el cine',
      refs: ['8.4.7'],
    },
    {
      key: 'cine',
      name: 'Cine',
      role: 'Significar',
      lead: 'Romance firma el momento de «Apagá tu celular».',
      actions: ['Mensaje institucional antes de la película, en todas las funciones de Cinemark y Cinépolis, durante las últimas tres semanas de junio.'],
      why: 'Es el momento de mayor atención de la sala y encaja con el concepto: soltar el celular para encontrarse.',
      value: 'Unos 694.488 espectadores en 3 semanas · USD 25.002 ($39,4 M)',
      budget: '26,1% del neto, junto con la vía pública',
      refs: ['8.4.8'],
    },
  ],
  discardedTitle: 'Medios evaluados y descartados',
  discarded: [
    { name: 'TV abierta y TV paga', reason: 'Audiencia más adulta, que no se puede segmentar; buena parte de la inversión quedaría fuera del target.' },
    { name: 'Radio y audio digital', reason: 'No muestran el paquete, clave para una marca que el 65,5% descubre en góndola.' },
    { name: 'Gráfica', reason: 'Una página en Clarín cuesta $140,4 M, más de la mitad del neto del plan, para un alcance reducido.' },
    { name: 'Sitios de noticias y programática', reason: 'El target se informa en redes, donde el plan ya pauta.' },
    { name: 'Video a demanda', reason: 'Ni ViX ni Disney+ informan su alcance en el target; YouTube ya cumple esa función.' },
    { name: 'Olga y otros streamings', reason: 'Olga compite por el mismo público joven que Luzu; Vorterix suma una audiencia diferente.' },
    { name: 'Vía pública fija y estadios', reason: 'Alcance masivo sin segmentación; los estadios, además, en un torneo con nombre de casa de apuestas.' },
    { name: 'Facebook y X', reason: 'Audiencia más adulta o alcance bajo frente a Instagram, TikTok y YouTube.' },
  ],
  refs: ['8.3.3', '8.4'],
}

/* 10 · Calendario ----------------------------------------------------------- */
export const calendar = {
  id: 'calendario',
  number: '10',
  eyebrow: 'Calendario',
  title: 'Doce semanas: lanzamiento, sostén y cierre.',
  text: 'Abril concentra el lanzamiento, mayo sostiene la frecuencia y junio cierra con el cine. Redes, retail media y el Buzón Romance corren las doce semanas.',
  weeks: ['5/4', '12/4', '19/4', '26/4', '3/5', '10/5', '17/5', '24/5', '31/5', '7/6', '14/6', '21/6'],
  months: [
    { name: 'Abril · lanzamiento', span: 4 },
    { name: 'Mayo · sostén', span: 4 },
    { name: 'Junio · cierre', span: 4 },
  ],
  // Semanas activas de cada soporte (1 a 12), según el flowchart de la tesis (Tabla 27)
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
    { name: 'Kiosco Romance', group: 'Vía pública', weeks: [1, 2, 3, 4, 5, 6, 7, 9, 10, 11] },
    { name: 'Cine · Apagá tu celular', group: 'Cine', weeks: [10, 11, 12] },
  ],
  scrubLabel: 'Mové la perilla para ver qué está al aire cada semana',
  activeLabel: (n: number) => (n === 1 ? '1 soporte activo' : `${n} soportes activos`),
  roadmapTitle: 'De la idea al informe final',
  roadmap: [
    { name: 'Planeamiento', when: 'Septiembre a diciembre de 2026', text: 'Brief, ideas y aprobación de la idea creativa.' },
    { name: 'Producción', when: 'Enero a marzo de 2027', text: 'Cotizaciones, piezas y entrega a los medios. Encuesta pre en marzo.' },
    { name: 'Al aire', when: '5 de abril al 27 de junio de 2027', text: 'Doce semanas con todos los medios en simultáneo.', key: true },
    { name: 'Evaluación', when: 'Julio de 2027', text: 'Encuesta post e informe final. Las ventas se siguen durante 12 meses.' },
  ],
  note: 'El Kiosco Romance va a una universidad por semana en días hábiles y a un parque en cuatro fines de semana.',
  refs: ['6.3.16', '8.5'],
}

/* 11 · Inversión ------------------------------------------------------------ */
export const investment = {
  id: 'inversion',
  number: '11',
  eyebrow: 'Inversión',
  title: 'Una inversión que se paga con mates.',
  totalLabel: 'Presupuesto total',
  total: 315_000_000,
  totalNote: 'Con IVA y comisión de agencia, en pesos de noviembre de 2026.',
  net: 241_046_832,
  netNote: 'Neto × 1,21 (IVA) × 1,08 (comisión de agencia).',
  method:
    'Se calcula con el método de objetivo y tarea: se fijan los objetivos, se definen las tareas para cumplirlos y se suma el costo de cada una (Kotler y Keller, 2016).',
  distributionTitle: 'Distribución por rubro',
  askLabel: 'Consultar sobre esta inversión',
  items: [
    { label: 'Vía pública y cine', net: 63_002_470, pct: 26.1, total: 82_331_627, detail: 'Kiosco Romance (10 jornadas) y «Apagá tu celular» en Cinemark y Cinépolis (3 semanas).' },
    { label: 'Producción', net: 48_209_366, pct: 20.0, total: 63_000_000, detail: 'Piezas y adaptaciones, dinámica de Luzu, contenido para el Kiosco y el cine, stoppers, postales y buzones.' },
    { label: 'Streaming en vivo', net: 37_823_500, pct: 15.7, total: 49_427_750, detail: 'Luzu TV (una dinámica y dos menciones en Nadie Dice Nada) y Vorterix (tres PNT en Paren la Mano).' },
    { label: 'Creadores de contenido', net: 27_720_000, pct: 11.5, total: 36_224_496, detail: 'Agustín Creevy, Sofi Martínez y El Trinche.' },
    { label: 'Punto de venta y prueba', net: 21_585_040, pct: 9.0, total: 28_207_329, detail: 'BTL «Buzón Romance» en 70 supermercados de Coto y Jumbo y mini packs para Rappi.' },
    { label: 'Pauta en redes sociales', net: 19_532_975, pct: 8.1, total: 25_525_692, detail: 'Instagram, TikTok y YouTube: 3,1 M de impresiones.' },
    { label: 'Retail media digital', net: 19_041_250, pct: 7.9, total: 24_883_106, detail: 'Mercado Ads, Rappi y PedidosYa.' },
    { label: 'Medición', net: 4_132_231, pct: 1.7, total: 5_400_000, detail: 'Encuesta pre y post campaña.' },
  ],
  calculator: {
    title: 'Hacé la cuenta',
    text: 'La tesis calcula el retorno con un 4% más de ventas y unos $850 de margen por kilo (el 30% de los $2.832 que recibe Gerula por kilo). Mové las perillas y mirá cuándo se paga la campaña.',
    baseKg: 5_700_000,
    incomePerKg: 2832,
    growth: { label: 'Crecimiento de ventas', min: 1, max: 8, step: 0.5, value: 4 },
    margin: { label: 'Margen de contribución', min: 20, max: 40, step: 1, value: 30 },
    outputs: { kg: 'kilos extra por año', profit: 'de ganancia extra por año', year: 'recuperado en el primer año', months: 'para pagar la campaña' },
    scenario: 'Escenario de la tesis',
  },
  paybackTitle: '¿Cuándo se paga?',
  payback: [
    { value: '$193,7 M', label: 'de ganancia extra por año si Romance vende un 4% más (228.000 kg × $850 de margen por kilo).' },
    { value: '61%', label: 'de la inversión se recupera en el primer año.' },
    { value: '20 meses', label: 'para terminar de pagarla, si los consumidores nuevos siguen comprando.' },
  ],
  whyTitle: '¿Por qué invertir?',
  why: 'Es la primera campaña paga de una marca que el 69% del target no conoce, en una categoría con líderes fuertes y una yerba muy sustituible. El efecto no termina en tres meses: si los nuevos consumidores siguen comprando, la inversión sigue dando retorno.',
  refs: ['8.1'],
}

/* 12 · Preguntas frecuentes -------------------------------------------------- */
export const faqSection = {
  id: 'preguntas',
  number: '12',
  eyebrow: 'Preguntas frecuentes',
  title: 'Lo que la tesis responde.',
  text: 'Respuestas breves, con el apartado de la tesis donde se desarrolla cada tema.',
  askTitle: '¿Tenés otra pregunta?',
  askText: 'Consultá a Ronda o escribinos si la tesis no tiene la información que buscás.',
  askCta: 'Preguntale a Ronda',
}

/* Cierre --------------------------------------------------------------------- */
export const closing = {
  id: 'cierre',
  lines: ['Siempre hay tiempo', 'para un mate.'],
  sub: 'Saldá tu deuda pendiente.',
  team: [
    { name: 'Andrea Gutiérrez Pinzón', role: 'Planificación estratégica y medios' },
    { name: 'Agustina Lattanzi', role: 'Dirección creativa y comunicación digital' },
  ],
  authorsCta: 'Conocé a las autoras',
}

/* Modo presentación ------------------------------------------------------------ */
export const presentation = {
  label: 'Modo presentación',
  exit: 'Volver al brief completo',
  notesToggle: { show: 'Mostrar notas', hide: 'Ocultar notas' },
  scenes: [
    {
      id: 'portada',
      kicker: 'Brief digital · Yerba Mate Romance',
      title: 'El mate que te debo.',
      notes: [
        'Trabajo Integrador Final de la Licenciatura en Publicidad de UADE: una campaña integral de posicionamiento con activación de prueba para Yerba Mate Romance.',
        'Doce semanas al aire, del 5 de abril al 27 de junio de 2027, con una inversión de $315 millones.',
      ],
    },
    {
      id: 'diagnostico',
      kicker: 'El diagnóstico',
      title: 'El hábito cambió. Compartir sigue valiendo.',
      notes: [
        'Encuesta a 403 personas (25 de agosto al 6 de septiembre de 2026) y entrevista a la psicóloga Rosario Estrada.',
        'El 59,7% de quienes toman mate cada semana lo toma más solo que acompañado; aun así, el 81,6% asocia compartirlo con cercanía y confianza. El 69% no conoce Romance.',
      ],
    },
    {
      id: 'insight',
      kicker: 'El insight',
      title: 'El mate no perdió deseo, perdió ocasiones.',
      notes: ['Nadie rechaza un mate cuando se lo ofrecen y todos dicen que sí a la juntada; el problema es que la juntada pasa cada vez menos.'],
    },
    {
      id: 'objetivos',
      kicker: '¿Por qué hacemos este brief?',
      title: 'Cuatro objetivos, una misma cuenta.',
      notes: [
        'Marketing: +4% de ventas en 12 meses (unos 228.000 kg). Comunicación: dar a conocer Romance como lubricante social al 60% del target.',
        'Medios: 60% de alcance con frecuencia 3, 180 iGRP. El plan llega al 63,2% con 199,7 iGRP.',
      ],
    },
    {
      id: 'concepto',
      kicker: 'El concepto',
      title: 'El mate que te debo.',
      notes: [
        '«Te debo unos mates» es la frase con la que postergamos a alguien. La campaña la convierte en una deuda que se paga con Romance.',
        'Es creíble porque la marca ya lo dice en su nombre e isotipo, se puede probar (12.000 muestras) y es accesible (7,6% menos que el promedio).',
      ],
    },
    {
      id: 'idea',
      kicker: 'La idea creativa',
      title: 'El Buzón Romance.',
      notes: [
        'Quien deja su carta en la isla del supermercado recibe, a cambio de su mail, un mini pack de 100 g para saldar la deuda.',
        'Islas en Coto y Jumbo (140 jornadas), stoppers en 70 supermercados, Kiosco Romance (10 jornadas) y sampling en Rappi.',
      ],
    },
    {
      id: 'piezas',
      kicker: 'Key visual y piezas',
      title: 'Un set, una paleta, una firma.',
      notes: [
        '15 piezas online y offline: lanzamiento, videocaso, tres testimoniales, spot de cine, serie gráfica, Kiosco, dinámica en Luzu, Creevy, Rappi y Mercado Ads.',
        'Todas cierran con «Siempre hay tiempo para un mate. Saldá tu deuda pendiente.».',
      ],
    },
    {
      id: 'medios',
      kicker: 'Estrategia de medios',
      title: 'Ir donde está el target.',
      notes: [
        'Streaming (Luzu y Vorterix), redes, creadores, retail media, punto de venta, vía pública móvil y cine, cada uno con un paso del embudo.',
        'Se descartan TV, radio, gráfica y vía pública fija por audiencia, costo o falta de segmentación.',
      ],
    },
    {
      id: 'inversion',
      kicker: 'Inversión',
      title: '$315 millones.',
      notes: [
        'Neto de $241 M; el total suma IVA y comisión de agencia. Vía pública y cine (26,1%) y producción (20%) son los rubros más grandes.',
        'Con un 4% más de ventas, Gerula recupera el 61% en el primer año y termina de pagar la campaña en unos 20 meses.',
      ],
    },
    {
      id: 'cierre',
      kicker: 'Cierre',
      title: 'Siempre hay tiempo para un mate.',
      notes: ['El mate no dejó de ser gregario: dejó de tener ocasiones. Romance ya lleva el encuentro en su nombre; la campaña le da una excusa para ofrecerlo.'],
    },
  ],
}

/* Tesis ---------------------------------------------------------------------- */
export const thesis = {
  label: 'Tesis de Publicidad (UADE) · Gutiérrez Pinzón y Lattanzi',
  refPrefix: 'Tesis, apartado',
}

/* Contacto ------------------------------------------------------------------- */
export const contact = {
  email: 'romanceyerba@gmail.com',
  label: 'Consultas sobre el proyecto',
}

/* Preguntale a Ronda --------------------------------------------------------- */
export const assistant = {
  name: 'Ronda · Asistente del brief',
  subtitle: 'Respuestas automáticas basadas en nuestra tesis',
  avatarAlt: 'Ilustración de las dos autoras de la tesis.',
  launcher: 'Preguntale a Ronda',
  intro: 'Hola. Respondo con información de la tesis y te digo en qué apartado verificarla. ¿Qué querés saber?',
  disclaimer: 'No es un chat con inteligencia artificial: busca entre respuestas redactadas y verificadas a partir de la tesis.',
  placeholder: 'Escribí tu pregunta',
  noMatch: 'No encontré esa información en la tesis.',
  notInThesis: 'La tesis no incluye esa información.',
  redirect: 'Podés escribir a',
  related: 'También puede interesarte',
  refsLabel: 'Tesis, apartado',
}

/* Las autoras ---------------------------------------------------------------- */
export const authors = {
  title: 'Las autoras del brief',
  intro: 'Responsables del proyecto, según la tesis (apartado 6.3.18).',
  people: [
    { name: 'Andrea Valentina Gutiérrez Pinzón', role: 'Planificación estratégica y medios.' },
    { name: 'Agustina Lattanzi', role: 'Dirección creativa y comunicación digital.' },
  ],
  image: { name: 'autoras', alt: 'Ilustración de las dos autoras del proyecto.' } satisfies ImageRef,
  contactLabel: 'Escribinos a',
  close: 'Cerrar',
}

/* Créditos ------------------------------------------------------------------- */
export const credits = {
  academic: {
    authors: ['Andrea Gutiérrez Pinzón', 'Agustina Lattanzi'],
    program: 'Licenciatura en Publicidad',
    university: 'Universidad Argentina de la Empresa — UADE',
    year: '2026',
  },
  disclaimer:
    'Proyecto académico (Trabajo Integrador Final, Licenciatura en Publicidad, UADE). No es un sitio oficial de Yerba Mate Romance ni de Gerula S.A.; las marcas mencionadas pertenecen a sus titulares.',
  brandAssets:
    'Romance, su logotipo, su packaging y sus fotografías de producto pertenecen a Gerula S.A. y se reproducen desde su sitio oficial con fines académicos.',
  brandUrl: 'https://yerbamateromance.com.ar/',
  photos:
    'Fotografías del set: producción propia de los testimoniales de la campaña. El Kiosco Romance es un boceto hecho con inteligencia artificial a partir del key visual.',
  media:
    'El logo de Luzu TV proviene de su sitio oficial y se usa solo para identificar un medio propuesto; los creadores y medios mencionados no implican acuerdos firmados.',
  type: 'Tipografía: Montserrat (Julieta Ulanovsky, SIL Open Font License).',
}
