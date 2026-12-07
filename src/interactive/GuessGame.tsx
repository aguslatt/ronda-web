import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { findings as f } from '../content'
import { Refs } from '../components/Refs'

const DOTS = Array.from({ length: 100 }, (_, i) => i)

/**
 * Adiviná el dato: cada pestaña pregunta por una cifra de la encuesta. La persona apuesta
 * con una perilla y al revelar, la grilla de 100 mates muestra la apuesta y el dato real.
 */
export function GuessGame() {
  const [active, setActive] = useState(0)
  const [guesses, setGuesses] = useState<number[]>(() => f.stats.map(() => 50))
  const [revealed, setRevealed] = useState<boolean[]>(() => f.stats.map(() => false))
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const result = useRef<HTMLDivElement>(null)
  const justRevealed = useRef(false)
  const base = useId()
  const stat = f.stats[active]
  const guess = guesses[active]
  const shown = revealed[active]
  const real = Math.round(stat.value)
  const diff = guess - stat.value
  const verdict = Math.abs(diff) <= 5 ? f.guess.hit : diff < 0 ? f.guess.low : f.guess.high

  const onKey = (event: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 }
    if (!(event.key in keys)) return
    event.preventDefault()
    const next = (active + keys[event.key] + f.stats.length) % f.stats.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  const setGuess = (value: number) => setGuesses((list) => list.map((item, i) => (i === active ? value : item)))
  const setShown = (value: boolean) => {
    justRevealed.current = value
    setRevealed((list) => list.map((item, i) => (i === active ? value : item)))
  }

  // Al revelar, el foco pasa al resultado (el botón que se tocó deja de existir)
  useEffect(() => {
    if (justRevealed.current && shown) {
      result.current?.focus({ preventScroll: true })
      justRevealed.current = false
    }
  }, [shown])

  return (
    <div className="guess card" data-reveal>
      <div className="guess__top">
        <p className="label">{f.explorerLabel}</p>
        <p className="guess__intro">{f.explorerIntro}</p>
      </div>
      <div className="guess__tabs" role="tablist" aria-label={f.explorerLabel} onKeyDown={onKey}>
        {f.stats.map((item, index) => (
          <button
            key={item.tab}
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
            <span>{revealed[index] ? item.display : '¿?'}</span>
            {item.tab}
          </button>
        ))}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className="guess__panel" key={active}>
        <p className="guess__question">{stat.question}</p>

        <div className={`guess__grid${shown ? ' is-shown' : ''}`} aria-hidden="true">
          {DOTS.map((i) => (
            <span
              key={i}
              className={`${i < guess ? 'is-guess' : ''}${shown && i < real ? ' is-real' : ''}`}
              style={{ '--i': i } as CSSProperties}
            />
          ))}
        </div>

        {!shown ? (
          <div className="guess__controls">
            <label className="guess__slider">
              <span className="label">{f.guess.yours}</span>
              <strong>{guess}%</strong>
              <input type="range" min={0} max={100} value={guess} onChange={(event) => setGuess(Number(event.target.value))} aria-label={`${f.guess.yours}: ${stat.question}`} />
            </label>
            <button type="button" className="btn btn-rojo" onClick={() => setShown(true)}>
              {f.guess.cta}
            </button>
          </div>
        ) : (
          <div ref={result} className="guess__result" tabIndex={-1} aria-live="polite">
            <p className="guess__verdict">{verdict}</p>
            <div className="guess__compare">
              <span>
                <span className="label">{f.guess.yours}</span>
                <strong className="is-guess">{guess}%</strong>
              </span>
              <span>
                <span className="label">{f.guess.real}</span>
                <strong className="is-real">{stat.display}</strong>
              </span>
            </div>
            <p className="guess__label">{stat.label}</p>
            <p className="guess__explanation">{stat.explanation}</p>
            <p className="guess__base">{stat.base}</p>
            <div className="guess__foot">
              <Refs refs={stat.refs} />
              <button type="button" className="guess__again" onClick={() => setShown(false)}>
                {f.guess.again}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
