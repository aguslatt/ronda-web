# El mate que te debo · Brief digital

Brief digital de la campaña integral de **Yerba Mate Romance**, «El mate que te debo»
(TIF de Publicidad, UADE · Andrea Gutiérrez Pinzón y Agustina Lattanzi).
El TIF lo cita como «Brief digital» en los apartados 6.3 y 7.1 (Figura 24).

Vite + React + TypeScript. Sin backend ni servicios externos en tiempo de ejecución:
la tipografía, las imágenes y los videos están autoalojados.

## Regla de contenido

Todo el texto sale del TIF o de las piezas de la carpeta de anexos. No hay frases inventadas:
los titulares de cada lámina son los nombres de los apartados del TIF y las frases grandes
son las de las piezas.

## Dirección de arte

La grilla es la de las láminas de las piezas (Kiosco, Nadie Dice Nada, Creevy, Rappi, Mercado Ads):

- **Fila superior** con el apartado del TIF y el capítulo en verde, sobre una línea fina.
- **Titulares** en rojo (`--rojo`), Montserrat Black, en mayúsculas y con punto final.
- **Etiquetas** en verde con punto, **cifras grandes** en rojo.
- **El set**: el sillón Chesterfield, los cubos y la alfombra de la producción de los testimoniales.

Colores y tipografía: bloque `:root` de `src/styles/global.css`.

## Recorrido

| Lámina | Apartado | Qué tiene |
| --- | --- | --- |
| Portada | 7.7 (piezas 7 a 10) | **El sillón se llena**: la serie gráfica en vivo; el sillón queda quieto y las fotos cambian con el scroll |
| Diagnóstico | 6.1 y 6.2 | Datos de la encuesta con perilla y las cuatro conclusiones |
| Objetivos | 6.3.1 a 6.3.4 | Objetivos, JTBD, metas de la encuesta y producto |
| Público objetivo | 6.3.5 a 6.3.9 | Clusters y el cambio **ahora / luego de ver la comunicación** |
| Insight | 6.3.10 y 6.3.11 | El insight sobre el sillón vacío |
| Concepto | 7.2 a 7.4 | Concepto, firma, reason why, tono, video de lanzamiento y su guion |
| Buzón Romance | 7.5 y 7.9 | Video de armado, stand BTL y fotogramas |
| Key visual | 7.6 | Key visual con puntos y la serie gráfica |
| Testimoniales | 7.8 | Los tres videos con la pregunta y la carta completa |
| Piezas | 7.7 | Las 15 piezas; cada una se abre en el visor |
| Medios | 8.2 a 8.4 | Objetivos por sistema, racional de cada medio con su pieza, embudo, audiencias |
| Calendario | 6.3.16 y 8.5 | Flowchart de 12 semanas con perilla, timings y medición |
| Presupuesto | 8.1 | Reparto por rubro y cuenta de retorno |

Además: **visor de piezas** (flechas para pasar, toque para ampliar), **Preguntale a Ronda**
(asistente sin IA, con respuestas redactadas desde el TIF en `src/data/ronda-kb.json`),
**modo presentación** (flechas, espacio, `N` para notas, `Esc`) y la ficha de las autoras.
Todo respeta `prefers-reduced-motion`.

## Dónde editar

| Qué | Dónde |
| --- | --- |
| Textos, cifras, fechas, imágenes y videos | `src/content.ts` |
| Respuestas del asistente | `src/data/ronda-kb.json` |
| Láminas | `src/sections/` |
| Estilos | `src/styles/global.css`, `brief.css`, `fields.css` (campos de color, recortes y formas), `widgets.css` |

### Imágenes

1. Guardar el original en `assets-src/`.
2. Registrarlo en `scripts/optimize-images.mjs`.
3. `npm run images` regenera los WebP en `public/img/` y el manifiesto de dimensiones.
4. Usarlo desde `src/content.ts` por su nombre.

Los recortes (`cut-*.png`) tienen el fondo quitado; los del sillón están alineados entre sí para que el sillón no se mueva en la portada.

### Videos

Están en `public/video/`, en H.264 a 720p. Cada uno tiene su fotograma de portada (`poster-*`) y
recién se descarga cuando alguien toca «Reproducir».

## Abrir la web

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev        # desarrollo en http://localhost:5173
npm run build      # versión final en /dist
npm run preview    # revisa localmente la versión final
```

## Publicar

`.github/workflows/deploy.yml` publica en GitHub Pages en cada push a `main`.

## Créditos

- Andrea Gutiérrez Pinzón (planificación estratégica y medios) y Agustina Lattanzi (dirección creativa y comunicación digital).
- Fotografías, videos y láminas: producción propia de la campaña (carpeta de anexos del TIF).
- Romance, su logotipo y su packaging pertenecen a Gerula S.A.; se usan con fines académicos.
- Tipografía: Montserrat (SIL Open Font License).
