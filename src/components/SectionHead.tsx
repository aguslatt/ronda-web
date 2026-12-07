import type { ReactNode } from 'react'
import { tif } from '../content'

interface SectionHeadProps {
  /** Apartados del TIF que respaldan la lámina */
  refs: string
  /** Capítulo del TIF, en verde a la derecha (como en las láminas de las piezas) */
  chapter: string
  title: ReactNode
  titleId: string
  tone?: 'claro' | 'oscuro'
}

/**
 * Cabecera de lámina, con la grilla de las piezas de la campaña: una fila con el
 * apartado del TIF y el capítulo, una línea fina y el titular rojo en mayúsculas.
 */
export function SectionHead({ refs, chapter, title, titleId, tone = 'claro' }: SectionHeadProps) {
  return (
    <header className={`bh bh--${tone}`}>
      <div className="bh__row">
        <span className="bh__refs">
          {tif.refPrefix} {refs}
        </span>
        <span className="bh__chapter">{chapter}</span>
      </div>
      <h2 id={titleId} className="bh__title">
        {title}
      </h2>
    </header>
  )
}
