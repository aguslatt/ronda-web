import { useId, useState, type CSSProperties } from 'react'
import { investment } from '../content'

const c = investment.calculator

const millions = (value: number) => `$${(value / 1_000_000).toLocaleString('es-AR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} M`
const number = (value: number) => Math.round(value).toLocaleString('es-AR')

/** Hacé la cuenta: cuánto deja un crecimiento de ventas y cuándo se paga la campaña. */
export function Calculator() {
  const id = useId()
  const [growth, setGrowth] = useState(c.growth.value)
  const [margin, setMargin] = useState(c.margin.value)

  const kg = (c.baseKg * growth) / 100
  const perKg = (c.incomePerKg * margin) / 100
  const profit = kg * perKg
  const year = Math.floor((profit / investment.total) * 100)
  const months = profit > 0 ? investment.total / (profit / 12) : Infinity
  const isThesis = growth === c.growth.value && margin === c.margin.value
  const fill = Math.min(100, year)

  return (
    <div className="calc card" data-reveal>
      <div className="calc__intro">
        <h3 className="subtitulo">{c.title}</h3>
        <p>{c.text}</p>
      </div>
      <div className="calc__grid">
        <div className="calc__inputs">
          <label htmlFor={`${id}-g`}>
            <span className="label">{c.growth.label}</span>
            <strong>{growth.toLocaleString('es-AR')}%</strong>
          </label>
          <input id={`${id}-g`} type="range" min={c.growth.min} max={c.growth.max} step={c.growth.step} value={growth} onChange={(event) => setGrowth(Number(event.target.value))} />
          <label htmlFor={`${id}-m`}>
            <span className="label">{c.margin.label}</span>
            <strong>
              {margin}% · ${number(perKg)} por kilo
            </strong>
          </label>
          <input id={`${id}-m`} type="range" min={c.margin.min} max={c.margin.max} step={c.margin.step} value={margin} onChange={(event) => setMargin(Number(event.target.value))} />
          <button
            type="button"
            className={`calc__scenario${isThesis ? ' is-on' : ''}`}
            onClick={() => {
              setGrowth(c.growth.value)
              setMargin(c.margin.value)
            }}
          >
            {c.scenario}: 4% · 30%
          </button>
        </div>
        <div className="calc__outputs" aria-live="polite">
          <div className="calc__gauge" style={{ '--v': fill } as CSSProperties} aria-hidden="true">
            <span>{year}%</span>
          </div>
          <ul>
            <li>
              <strong>{number(kg)}</strong>
              <span>{c.outputs.kg}</span>
            </li>
            <li>
              <strong>{millions(profit)}</strong>
              <span>{c.outputs.profit}</span>
            </li>
            <li>
              <strong>{year}%</strong>
              <span>{c.outputs.year}</span>
            </li>
            <li>
              <strong>{Number.isFinite(months) ? `${Math.round(months)} meses` : '—'}</strong>
              <span>{c.outputs.months}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
