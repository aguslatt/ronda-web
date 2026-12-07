/*
 * Tipografía del sistema: Montserrat (variable, 100–900), la misma del key visual
 * de la campaña. SIL Open Font License. Se registra con FontFace a partir de la URL
 * que resuelve Vite, así funciona igual en desarrollo y publicada en una subcarpeta.
 */
import montserrat from './assets/fonts/montserrat-latin-wght.woff2'

/** Registra y carga la fuente. Resuelve cuando terminó (o falló). */
export function loadFonts(): Promise<unknown> {
  if (!('fonts' in document) || typeof FontFace === 'undefined') return Promise.resolve()
  const face = new FontFace('Montserrat', `url(${montserrat}) format('woff2')`, {
    weight: '100 900',
    style: 'normal',
    display: 'swap',
  })
  document.fonts.add(face)
  return face.load().catch(() => undefined)
}
