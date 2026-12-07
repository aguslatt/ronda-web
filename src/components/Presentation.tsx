import { useCallback, useEffect, useRef, useState } from 'react'
import { allPieces, findings, hero, investment, media, objectives, presentation as p, site, testimonials } from '../content'
import { Picture } from './Picture'
import { onOpenPresentation } from '../presentation/bus'
import './Presentation.css'

const millones = (value: number) => `$${Math.round(value / 1_000_000)} M`

/** Recurso visual de cada escena, con las mismas piezas y datos de la web. */
function Visual({ id }: { id: string }) {
  switch (id) {
    case 'portada':
      return (
        <figure className="pv pv--kv">
          <Picture name="key-visual" alt="Key visual de la campaña." sizes="80vw" />
        </figure>
      )
    case 'diagnostico':
      return (
        <ul className="pv pv--stats">
          {findings.stats.map((stat) => (
            <li key={stat.display}>
              <strong>{stat.display}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      )
    case 'objetivos':
      return (
        <ul className="pv pv--goals">
          {objectives.cards.map((card) => (
            <li key={card.tag}>
              <span>{card.tag}</span>
              <strong>{card.value}</strong>
            </li>
          ))}
        </ul>
      )
    case 'insight':
      return (
        <figure className="pv pv--photo">
          <Picture name="cut-sofa-vacio" alt="" sizes="60vw" />
        </figure>
      )
    case 'concepto':
      return (
        <figure className="pv pv--photo">
          <Picture name={hero.steps[1].image.name} alt="" sizes="70vw" />
        </figure>
      )
    case 'buzon':
      return (
        <figure className="pv pv--photo">
          <Picture name="stand-btl" alt="Stand del Buzón Romance en un supermercado." sizes="70vw" />
        </figure>
      )
    case 'testimoniales':
      return (
        <ul className="pv pv--posters">
          {testimonials.stories.map((story) => (
            <li key={story.key}>
              <Picture name={story.video.poster} alt="" sizes="30vw" />
              <span>{story.name}</span>
            </li>
          ))}
        </ul>
      )
    case 'piezas':
      return (
        <ul className="pv pv--pieces">
          {allPieces.map((piece) => {
            const first = piece.media[0]
            return (
              <li key={piece.n}>
                <Picture name={first.kind === 'video' ? first.video.poster : first.image.name} alt="" sizes="16vw" />
                <span>{piece.n}</span>
              </li>
            )
          })}
        </ul>
      )
    case 'medios':
      return (
        <ul className="pv pv--goals">
          {media.goalNumbers.map((item) => (
            <li key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </li>
          ))}
        </ul>
      )
    case 'presupuesto':
      return (
        <ul className="pv pv--budget">
          {investment.items.map((item) => (
            <li key={item.label} style={{ ['--w' as string]: item.pct }}>
              <span>{item.label}</span>
              <strong>{millones(item.net)}</strong>
            </li>
          ))}
        </ul>
      )
    default:
      return (
        <figure className="pv pv--photo">
          <Picture name={site.logoLight.name} alt={site.brand} sizes="40vw" />
        </figure>
      )
  }
}

export function Presentation() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const [notes, setNotes] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const opener = useRef<Element | null>(null)
  const total = p.scenes.length

  const close = useCallback(() => {
    setOpen(false)
    document.documentElement.classList.remove('is-locked')
    if (opener.current instanceof HTMLElement) opener.current.focus()
  }, [])

  useEffect(
    () =>
      onOpenPresentation((scene) => {
        opener.current = document.activeElement
        setIndex(scene ?? 0)
        setOpen(true)
        document.documentElement.classList.add('is-locked')
      }),
    [],
  )

  useEffect(() => {
    if (!open) return
    ref.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      else if (['ArrowRight', 'PageDown', ' '].includes(event.key)) setIndex((value) => Math.min(total - 1, value + 1))
      else if (['ArrowLeft', 'PageUp'].includes(event.key)) setIndex((value) => Math.max(0, value - 1))
      else if (event.key === 'Home') setIndex(0)
      else if (event.key === 'End') setIndex(total - 1)
      else if (event.key.toLowerCase() === 'n') setNotes((value) => !value)
      else return
      event.preventDefault()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, total, close])

  if (!open) return null
  const scene = p.scenes[index]
  const last = scene.id === 'cierre'

  return (
    <div ref={ref} className={`presentation${last ? ' is-red' : ''}`} role="dialog" aria-modal="true" aria-label={p.label} tabIndex={-1}>
      <header className="presentation__bar">
        <Picture name={last ? site.logoLight.name : site.logo.name} alt={site.brand} sizes="96px" className="presentation__logo" />
        <span className="presentation__count">
          {index + 1} / {total}
        </span>
        <button type="button" className="presentation__exit" onClick={close}>
          {p.exit}
        </button>
      </header>

      <div className="presentation__scene" key={scene.id} aria-live="polite">
        <div className="presentation__copy">
          <p className="kicker">{scene.kicker}</p>
          <h2 className="presentation__title">{scene.title}</h2>
          {notes && (
            <ul className="presentation__notes">
              {scene.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          )}
        </div>
        <Visual id={scene.id} />
      </div>

      <footer className="presentation__nav">
        <button type="button" onClick={() => setIndex((value) => Math.max(0, value - 1))} disabled={index === 0} aria-label="Escena anterior">
          ←
        </button>
        <div className="presentation__dots">
          {p.scenes.map((item, i) => (
            <button key={item.id} type="button" aria-label={`Ir a la escena ${i + 1}: ${item.title}`} aria-current={i === index ? 'step' : undefined} onClick={() => setIndex(i)} />
          ))}
        </div>
        <button type="button" className="presentation__notes-toggle" onClick={() => setNotes((value) => !value)} aria-pressed={notes}>
          {notes ? p.notesToggle.hide : p.notesToggle.show}
        </button>
        <button type="button" onClick={() => setIndex((value) => Math.min(total - 1, value + 1))} disabled={index === total - 1} aria-label="Escena siguiente">
          →
        </button>
      </footer>
    </div>
  )
}
