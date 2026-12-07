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
  // Set de la campaña «El mate que te debo»: fotografías de la producción de los testimoniales
  { name: 'sillon-vacio', file: 'sillon-vacio.jpg', widths: [800, 1200, 1600] },
  { name: 'sillon-amigas', file: 'sillon-amigas.jpg', widths: [800, 1200, 1600] },
  { name: 'sillon-madre-hija', file: 'sillon-madre-hija.jpg', widths: [800, 1200, 1600] },
  { name: 'sillon-padre-hijo', file: 'sillon-padre-hijo.jpg', widths: [800, 1200, 1600] },
  // Key visual de la campaña (Figura 25 de la tesis)
  { name: 'key-visual', file: 'key-visual.jpg', widths: [800, 1280, 1920], quality: 82 },
  // Kiosco Romance: boceto de la acción de vía pública móvil (capítulo 7)
  { name: 'kiosco', file: 'kiosco.jpg', widths: [640, 1260] },
  // Recursos de Romance: logotipo verde y blanco, envase Tradicional y medallón
  { name: 'romance-logo-verde', file: 'romance-logo-verde.png', widths: [300, 589], quality: 92 },
  { name: 'romance-logo-blanco', file: 'romance-logo-blanco.png', widths: [300, 589], quality: 92 },
  { name: 'romance-tradicional', file: 'romance-tradicional.png', widths: [320, 620], quality: 88 },
  // Medallón: recorte cuadrado centrado en el aro (centro ≈ 211, 436 en el envase de 620 px)
  { name: 'romance-medallon', file: 'romance-tradicional.png', widths: [300], quality: 92, extract: { left: 61, top: 288, width: 300, height: 300 } },
  { name: 'romance-cebada', file: 'romance-cebada.jpg', widths: [480, 800] },
  { name: 'romance-cosecha', file: 'romance-cosecha.jpg', widths: [640, 1000] },
  // Medios: logo oficial de Luzu TV (luzutv.com.ar), solo para identificar el medio propuesto
  { name: 'medio-luzu-tv', file: 'medio-luzu-tv.png', widths: [280, 560], quality: 92 },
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
