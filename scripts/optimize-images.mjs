// Genera versiones WebP responsive en public/img y un manifiesto con dimensiones
// (src/data/images.generated.json) para reservar el espacio de cada imagen.
// Uso: npm run images  ·  Fuentes originales en assets-src/
import sharp from 'sharp'
import { mkdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const SRC = path.join(root, 'assets-src')
const OUT = path.join(root, 'public', 'img')
const MANIFEST = path.join(root, 'src', 'data', 'images.generated.json')

const jobs = [
  // El sillón: fotografías del set de los testimoniales, alineadas para que el sillón no se mueva
  { name: 'sillon-vacio', file: 'sillon-vacio.jpg', widths: [800, 1200, 1600] },
  { name: 'sillon-amigas', file: 'sillon-amigas.jpg', widths: [800, 1200, 1600] },
  { name: 'sillon-abuela-nieta', file: 'sillon-abuela-nieta.jpg', widths: [800, 1200, 1600] },
  { name: 'sillon-padre-hijo', file: 'sillon-padre-hijo.jpg', widths: [800, 1200, 1600] },
  // Key visual (Figura 25) y serie gráfica (piezas 7 a 10)
  { name: 'key-visual', file: 'key-visual.jpg', widths: [800, 1280, 1920], quality: 82 },
  { name: 'grafica-01', file: 'grafica-01.jpg', widths: [640, 1280, 1920], quality: 82 },
  { name: 'grafica-03', file: 'grafica-03.png', widths: [640, 1280, 1920], quality: 82 },
  { name: 'grafica-04', file: 'grafica-04.jpg', widths: [640, 1280, 1920], quality: 82 },
  // Láminas de las piezas (carpeta de anexos)
  { name: 'pieza-posteos', file: 'pieza-posteos.png', widths: [640, 1280, 2400], quality: 80 },
  { name: 'pieza-historias', file: 'pieza-historias.jpg', widths: [640, 1280, 1920], quality: 80 },
  { name: 'pieza-kiosco', file: 'pieza-kiosco.jpg', widths: [640, 1280, 1920], quality: 80 },
  { name: 'pieza-ndn', file: 'pieza-ndn.png', widths: [640, 1280, 2400], quality: 80 },
  { name: 'pieza-creevy', file: 'pieza-creevy.png', widths: [640, 1280, 2400], quality: 80 },
  { name: 'pieza-rappi', file: 'pieza-rappi.png', widths: [640, 1280, 2400], quality: 80 },
  { name: 'pieza-mercado-ads', file: 'pieza-mercado-ads.png', widths: [640, 1280, 2400], quality: 80 },
  // Figuras 28 y 29: stand BTL y fotogramas del video de armado
  { name: 'stand-btl', file: 'stand-btl.jpg', widths: [640, 1280, 1920] },
  { name: 'btl-fotogramas', file: 'btl-fotogramas.jpg', widths: [640, 1280, 1920] },
  // Fotogramas de portada de los videos
  { name: 'poster-lanzamiento', file: 'poster-lanzamiento.jpg', widths: [640, 1280, 1600] },
  { name: 'poster-armado', file: 'poster-armado.jpg', widths: [640, 1280, 1600] },
  { name: 'poster-amistad', file: 'poster-amistad.jpg', widths: [640, 1280, 1600] },
  { name: 'poster-abuela-nieta', file: 'poster-abuela-nieta.jpg', widths: [640, 1280, 1600] },
  { name: 'poster-padre-hijo', file: 'poster-padre-hijo.jpg', widths: [640, 1280, 1600] },
  { name: 'poster-cine', file: 'poster-cine.jpg', widths: [640, 1280, 1600] },
  // Recursos de Romance: logotipo verde y blanco y envase Tradicional
  { name: 'romance-logo-verde', file: 'romance-logo-verde.png', widths: [300, 589], quality: 92 },
  { name: 'romance-logo-blanco', file: 'romance-logo-blanco.png', widths: [300, 589], quality: 92 },
  { name: 'romance-tradicional', file: 'romance-tradicional.png', widths: [320, 620], quality: 88 },
  // Ilustración de las autoras: completa para la ficha
  { name: 'autoras', file: 'autoras.jpg', widths: [320, 640], quality: 90 },
  // Avatar del asistente: recorte centrado en las dos caras
  { name: 'autoras-duo', file: 'autoras.jpg', widths: [96, 192, 320], quality: 92, extract: { left: 98, top: 42, width: 452, height: 452 } },
]

await rm(OUT, { recursive: true, force: true })
await mkdir(OUT, { recursive: true })
await mkdir(path.dirname(MANIFEST), { recursive: true })

const manifest = {}
for (const job of jobs) {
  const pipeline = () => {
    const image = sharp(path.join(SRC, job.file))
    return job.extract ? image.extract(job.extract) : image
  }
  const { info } = await pipeline().toBuffer({ resolveWithObject: true })
  const widths = job.widths.filter((w) => w <= info.width)
  if (!widths.length) widths.push(info.width)

  for (const width of widths) {
    let resized = await pipeline().resize({ width, withoutEnlargement: true }).ensureAlpha().png().toBuffer()
    if (job.mask === 'circle') {
      const { height } = await sharp(resized).metadata()
      const circle = Buffer.from(
        `<svg width="${width}" height="${height}"><circle cx="${width / 2}" cy="${height / 2}" r="${Math.min(width, height) / 2}" fill="#fff"/></svg>`,
      )
      resized = await sharp(resized).composite([{ input: circle, blend: 'dest-in' }]).png().toBuffer()
    }
    await sharp(resized)
      .webp({ quality: job.quality ?? 78, alphaQuality: 90, effort: 5 })
      .toFile(path.join(OUT, `${job.name}-${width}.webp`))
  }
  const largest = widths[widths.length - 1]
  manifest[job.name] = { width: largest, height: Math.round((info.height * largest) / info.width), widths }
  console.log(`✓ ${job.name}: ${widths.join(', ')} (${info.width}×${info.height})`)
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log(`Manifiesto: ${path.relative(root, MANIFEST)}`)
