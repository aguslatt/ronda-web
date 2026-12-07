import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { media } from '../content'

/** Una semana del target: cada momento muestra en qué medio lo encuentra la campaña. */
export function Week() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const base = useId()
  const moment = media.week[active]
  const total = media.week.length

  const go = (next: number) => {
    const index = (next + total) % total
    setActive(index)
    return index
  }

  const onKey = (event: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 }
    if (!(event.key in keys)) return
    event.preventDefault()
    tabs.current[go(active + keys[event.key])]?.focus()
  }

  return (
    <div className="week">
      <div className="week__head" data-reveal>
        <h3 className="subtitulo">{media.weekTitle}</h3>
        <p>{media.weekText}</p>
      </div>
      <div className="week__days" role="tablist" aria-label={media.weekTitle} onKeyDown={onKey}>
        {media.week.map((item, index) => (
          <button
            key={item.day}
            ref={(element) => {
              tabs.current[index] = element
            }}
            id={`${base}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls={`${base}-panel`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
          >
            <span>{item.day.slice(0, 3)}</span>
            <small>{item.time}</small>
          </button>
        ))}
      </div>
      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className="week__card" key={active}>
        <div className="week__clock" aria-hidden="true">
          <span>{moment.day}</span>
          <strong>{moment.time}</strong>
        </div>
        <div className="week__body">
          <p className="week__scene">{moment.scene}</p>
          <p className="week__medium">{moment.medium}</p>
          <p className="week__touch">{moment.touch}</p>
          <span className={`week__stage week__stage--${moment.stage.toLowerCase()}`}>{moment.stage}</span>
        </div>
        <button type="button" className="week__next" onClick={() => go(active + 1)} aria-label="Siguiente momento">
          <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <path d="M4 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
