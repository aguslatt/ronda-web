import { useState } from 'react'
import { insight as i } from '../content'

/** Excusas vencidas: se tachan de a una; cuando no queda ninguna, aparece el sello. */
export function Excuses() {
  const [crossed, setCrossed] = useState<boolean[]>(() => i.excuses.map(() => false))
  const left = crossed.filter((value) => !value).length
  const done = left === 0

  return (
    <div className={`excuses${done ? ' is-done' : ''}`}>
      <p className="excuses__title">{i.excusesTitle}</p>
      <ul className="excuses__list">
        {i.excuses.map((excuse, index) => (
          <li key={excuse}>
            <button
              type="button"
              aria-pressed={crossed[index]}
              onClick={() => setCrossed((list) => list.map((value, j) => (j === index ? !value : value)))}
            >
              <span>{excuse}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="excuses__foot" aria-live="polite">
        {done ? (
          <p className="excuses__stamp">
            <strong>{i.excusesDone[0]}</strong> {i.excusesDone[1]}
          </p>
        ) : (
          <p className="excuses__left">{i.excusesLeft(left)}</p>
        )}
        <button type="button" className="excuses__all" onClick={() => setCrossed(i.excuses.map(() => !done))}>
          {done ? i.excusesReset : i.excusesAll}
        </button>
      </div>
    </div>
  )
}
