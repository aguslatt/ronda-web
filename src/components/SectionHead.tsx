import type { ReactNode } from 'react'

interface SectionHeadProps {
  number: string
  eyebrow: string
  title: ReactNode
  titleId: string
  text?: ReactNode
  center?: boolean
  className?: string
}

/** Cabecera de sección: número y etiqueta en verde, titular en rojo y bajada. */
export function SectionHead({ number, eyebrow, title, titleId, text, center = false, className = '' }: SectionHeadProps) {
  return (
    <header className={`section-head${center ? ' section-head--center' : ''} ${className}`}>
      <p className="kicker" data-reveal="fade">
        <span className="kicker__number">{number}</span>
        <span aria-hidden="true">·</span>
        {eyebrow}
      </p>
      <h2 id={titleId} className="titulo" data-reveal>
        {title}
      </h2>
      {text && (
        <p className="bajada" data-reveal data-delay="1">
          {text}
        </p>
      )}
    </header>
  )
}
