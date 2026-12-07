# El mate que te debo · Brief digital

Brief digital de la campaña integral de **Yerba Mate Romance**, «El mate que te debo»
(tesis de Publicidad, UADE · Andrea Gutiérrez Pinzón y Agustina Lattanzi).
La tesis lo cita como «Brief digital» en los apartados 6.3 y 7.1.

Vite + React + TypeScript. Sin backend ni servicios externos en tiempo de ejecución:
la tipografía y las imágenes están autoalojadas.

## Dirección de arte

Sigue el key visual de la campaña (apartado 7.6):

- **Fondo de estudio** en crema (`--crema`), con un grano de papel muy sutil.
- **Titulares** en rojo (`--rojo`), Montserrat Black, en mayúsculas y con punto final.
- **Concepto y bajadas** en verde (`--verde`), Montserrat liviana.
- **El set**: el sillón Chesterfield, los cubos y la alfombra de la producción de los testimoniales.
- Logo de Romance siempre arriba; botones en cápsula; cinta roja con las frases de la campaña.

Colores, tipografía y tamaños: bloque `:root` de `src/styles/global.css`.

## Recorrido

| # | Sección | Qué tiene de interactivo |
| --- | --- | --- |
| 00 | Portada | **El sillón se llena**: escena fija que cambia con el scroll, del sillón vacío al key visual |
| 01 | Diagnóstico | **Adiviná el dato**: apuesta con una perilla y grilla de 100 mates con el dato real |
| 02 | Marca y producto | Barras de asociaciones |
| 03 | Público | Cifras que cuentan al entrar |
| 04 | Insight | **Excusas vencidas**: se tachan y aparece el sello |
| 05 | Objetivos | Marketing, JTBD, comunicación y medios; objetivo por sistema |
| 06 | Concepto | **La cuenta pendiente**: ticket que se imprime con el nombre y el tiempo |
| 07 | La idea | **Probá el buzón**: se escribe la carta, se echa al buzón y sale el mini pack |
| 08 | Key visual y piezas | **Abrí la carta**: el sobre se abre y el sillón vacío se llena |
| 09 | Medios | Embudo, **una semana del target** y explorador de los siete medios |
| 10 | Calendario | Flowchart de 12 semanas con **perilla por semana** |
| 11 | Inversión | Distribución por rubro y **calculadora de retorno** |
| 12 | Preguntas | Selección de la base del asistente |

Además: **Preguntale a Ronda** (asistente sin IA, con respuestas redactadas desde la tesis en
`src/data/ronda-kb.json`), **modo presentación** (flechas, espacio, `N` para notas, `Esc`) y la ficha de las autoras.
Todo respeta `prefers-reduced-motion`.

## Fuentes

Todos los datos salen de la versión final de la tesis: capítulos 4 a 6 (investigación y brief),
7 (propuesta creativa) y 8 (propuesta de medios, tablas 16 a 27). Cada bloque indica el apartado
que lo respalda. Las frases de la portada y los juegos («la cuenta pendiente», la postal) vienen
de la landing de la campaña: https://el-mate-que-te-debo.vercel.app/

## Dónde editar

| Qué | Dónde |
| --- | --- |
| Textos, cifras, fechas, imágenes | `src/content.ts` |
| Respuestas del asistente y preguntas frecuentes | `src/data/ronda-kb.json` |
| Secciones | `src/sections/` |
| Piezas interactivas | `src/interactive/` |
| Estilos | `src/styles/global.css`, `sections.css`, `interactive.css` |

### Imágenes

1. Guardar el original en `assets-src/`.
2. Registrarlo en `scripts/optimize-images.mjs`.
3. `npm run images` regenera los WebP en `public/img/` y el manifiesto de dimensiones.
4. Usarlo desde `src/content.ts` por su nombre.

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
- Fotografías del set: producción propia de los testimoniales. Kiosco Romance: boceto con IA a partir del key visual.
- Romance, su logotipo y su packaging pertenecen a Gerula S.A.; se usan con fines académicos.
- Logo de Luzu TV: sitio oficial, solo para identificar el medio propuesto.
- Tipografía: Montserrat (SIL Open Font License).
