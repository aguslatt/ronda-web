import { useId, useState } from 'react'
import { concept } from '../content'

const b = concept.bill

/** Pasos de la perilla, en semanas: de una semana a cinco años. */
const STOPS = [1, 2, 3, 4, 6, 8, 12, 16, 20, 26, 34, 39, 52, 78, 104, 156, 208, 260]

function since(weeks: number) {
  if (weeks < 4) return weeks === 1 ? 'una semana' : `${weeks} semanas`
  if (weeks < 52) {
    const months = Math.round(weeks / 4.33)
    return months === 1 ? 'un mes' : `${months} meses`
  }
  const years = Math.round((weeks / 52) * 2) / 2
  return years === 1 ? 'un año' : `${String(years).replace('.', ',')} años`
}

/** La cuenta pendiente: un ticket que se imprime con todo lo que se perdieron. */
export function Bill() {
  const [name, setName] = useState('')
  const [stop, setStop] = useState(9)
  const id = useId()
  const weeks = STOPS[stop]
  const who = name.trim() || b.namePlaceholder
  const fmt = (n: number) => new Intl.NumberFormat('es-AR').format(Math.round(n))

  const lines = [
    { label: 'Semanas sin verse', value: fmt(weeks) },
    { label: 'Rondas salteadas', value: fmt(weeks) },
    { label: 'Mates sin cebar', value: fmt(weeks * 12) },
    { label: 'Chismes vencidos', value: fmt(weeks * 3) },
    { label: '«Tenemos que vernos»', value: fmt(Math.max(1, weeks / 2)) },
    { label: 'Audios de 4 minutos', value: fmt(weeks * 1.5) },
    { label: 'Abrazos', value: '1 (largo)' },
  ]

  return (
    <div className="bill">
      <div className="bill__controls">
        <h3 className="subtitulo">{b.title}</h3>
        <p className="bill__text">{b.text}</p>
        <label className="bill__field" htmlFor={`${id}-name`}>
          <span className="label">{b.nameLabel}</span>
        </label>
        <input
          id={`${id}-name`}
          className="bill__input"
          value={name}
          maxLength={24}
          placeholder={b.namePlaceholder}
          onChange={(event) => setName(event.target.value)}
          autoComplete="off"
        />
        <label className="bill__field" htmlFor={`${id}-since`}>
          <span className="label">{b.sinceLabel}</span>
          <strong>{since(weeks)}</strong>
        </label>
        <input
          id={`${id}-since`}
          className="bill__range"
          type="range"
          min={0}
          max={STOPS.length - 1}
          value={stop}
          onChange={(event) => setStop(Number(event.target.value))}
          aria-valuetext={since(weeks)}
        />
        <p className="bill__note">{b.note}</p>
      </div>

      <div className="bill__paper" aria-live="polite">
        <div className="bill__ticket" key={`${weeks}-${who}`}>
          <p className="bill__head">{b.header}</p>
          <p className="bill__meta">
            {b.table} · N.º {String(400 + weeks).padStart(4, '0')}
          </p>
          <p className="bill__meta">Cliente: vos y {who}</p>
          <ul className="bill__lines">
            {lines.map((line, index) => (
              <li key={line.label} style={{ animationDelay: `${index * 70}ms` }}>
                <span>{line.label}</span>
                <span>{line.value}</span>
              </li>
            ))}
          </ul>
          <p className="bill__total">
            <span>{b.total}</span>
            <strong>{b.totalValue}</strong>
          </p>
          <p className="bill__footer">
            {b.footer.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        </div>
      </div>
    </div>
  )
}
