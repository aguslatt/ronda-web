import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { closing, concept, findings, idea, insight, investment, media, objectives, pieces, presentation as p, site } from '../content'
import { Picture } from './Picture'
import { onOpenPresentation } from '../presentation/bus'
import './Presentation.css'

const millones = (value: number) => `$${Math.round(value / 1_000_000)} M`

/** Recurso visual de cada escena, armado con los mismos datos de la web. */
function Visual({ id }: { id: string }) {
  switch (id) {
    case 'portada':
      return (
        <figure className="pv pv--kv">
          <Picture name={pieces.keyVisual.name} alt={pieces.keyVisual.alt} sizes="80vw" />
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
    case 'insight':
      return (
        <div className="pv pv--insight">
          <Picture name={insight.image.name} alt="" sizes="70vw" />
          <p>{insight.lines.join(' ')}</p>
        </div>
      )
    case 'objetivos':
      return (
        <ul className="pv pv--goals">
          {objectives.cards.map((card) => (
            <li key={card.tag}>
              <span>{card.tag}</span>
              <strong>{card.value}</strong>
              <p>{card.text}</p>
            </li>
          ))}
        </ul>
      )
    case 'concepto':
      return (
        <div className="pv pv--concept">
          <p className="pv__sign">
            {concept.signature.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <ol>
            {concept.reasons.map((reason) => (
              <li key={reason.title}>
                <strong>{reason.title}</strong> {reason.text}
              </li>
            ))}
          </ol>
        </div>
      )
    case 'idea':
      return (
        <div className="pv pv--idea">
          <ol>
            {idea.steps.map((step, index) => (
              <li key={step.title}>
                <span>0{index + 1}</span>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <Picture name={idea.kiosk.image.name} alt={idea.kiosk.image.alt} sizes="40vw" />
        </div>
      )
    case 'piezas':
      return (
        <ul className="pv pv--stories">
          {pieces.stories.map((story) => (
            <li key={story.name}>
              <Picture name={story.image.name} alt={story.image.alt} sizes="26vw" />
              <strong>{story.name}</strong>
              <span>«{story.letter}»</span>
            </li>
          ))}
        </ul>
      )
    case 'medios':
      return (
        <div className="pv pv--media">
          <ol className="pv__funnel">
            {media.funnel.map((step, index) => (
              <li key={step.stage} style={{ '--i': index } as CSSProperties}>
                <strong>{step.stage}</strong>
                <span>{step.goal}</span>
              </li>
            ))}
          </ol>
          <ul className="pv__chips">
            {media.channels.map((channel) => (
              <li key={channel.key}>{channel.name}</li>
            ))}
          </ul>
        </div>
      )
    case 'inversion': {
      let offset = 0
      return (
        <div className="pv pv--budget">
          <p className="pv__total">{millones(investment.total)}</p>
          <div className="pv__bar">
            {investment.items.map((item, index) => {
              const style = { '--o': offset, '--w': item.pct } as CSSProperties
              offset += item.pct
              return <span key={item.label} className={`tone-${index + 1}`} style={style} />
            })}
          </div>
          <ul className="pv__legend">
            {investment.items.map((item, index) => (
              <li key={item.label}>
                <span className={`tone-${index + 1}`} />
                {item.label} <strong>{item.pct.toLocaleString('es-AR')}%</strong>
              </li>
            ))}
          </ul>
        </div>
      )
    }
    default:
      return (
        <div className="pv pv--closing">
          <Picture name={site.logoLight.name} alt={site.logoLight.alt} sizes="240px" />
          <p>
            {closing.lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <span>{closing.sub}</span>
        </div>
      )
  }
}

/** Modo presentación para la defensa: una escena por pantalla, con teclado y notas. */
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
