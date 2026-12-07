import { useState, type CSSProperties } from 'react'
import { chapters, investment as inv } from '../content'
import { SectionHead } from '../components/SectionHead'
import { openAssistant } from '../assistant/bus'
import { useInView } from '../hooks/useInView'
import { Calculator } from '../interactive/Calculator'
import { CountUp } from '../interactive/CountUp'

const pesos = (value: number) => `$${new Intl.NumberFormat('es-AR').format(value)}`
const pct = (value: number) => `${value.toLocaleString('es-AR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`

export function Investment() {
  const [ref, inView] = useInView<HTMLDivElement>(0.25)
  const [hover, setHover] = useState<number | null>(null)
  let offset = 0

  return (
    <section id={inv.id} className="lamina lamina--crema investment" aria-labelledby={`${inv.id}-titulo`}>
      <div className="wrap">
        <SectionHead refs={inv.refs} chapter={chapters.media} title={inv.title} titleId={`${inv.id}-titulo`} />

        <div className="investment__top">
          <div className="total">
            <p className="tag">{inv.totalLabel}</p>
            <strong className="total__value">
              <CountUp value={pesos(inv.total)} duration={1800} />
            </strong>
            <p>{inv.totalNote}</p>
            <p className="total__net">
              Neto: <strong>{pesos(inv.net)}</strong>
            </p>
            <p className="note">{inv.netNote}</p>
          </div>
          <div className="investment__method">
            <p className="tag">{inv.methodLabel}</p>
            <p>{inv.method}</p>
          </div>
        </div>

        <div ref={ref} className={`budget${inView ? ' is-in' : ''}`}>
          <p className="tag">{inv.distributionLabel}</p>
          <div className="budget__bar" aria-hidden="true">
            {inv.items.map((item, index) => {
              const style = { '--o': offset, '--w': item.pct, '--d': `${index * 70}ms` } as CSSProperties
              offset += item.pct
              return (
                <span
                  key={item.label}
                  className={`tone-${index + 1}${hover === index ? ' is-hover' : ''}`}
                  style={style}
                  onPointerEnter={() => setHover(index)}
                  onPointerLeave={() => setHover(null)}
                />
              )
            })}
          </div>
          <table className="budget__table">
            <caption className="sr-only">Presupuesto por rubro, de abril a junio de 2027, en pesos de noviembre de 2026</caption>
            <thead>
              <tr>
                <th scope="col">Rubro</th>
                <th scope="col">Neto</th>
                <th scope="col">%</th>
                <th scope="col">Total con IVA y comisión</th>
              </tr>
            </thead>
            <tbody>
              {inv.items.map((item, index) => (
                <tr
                  key={item.label}
                  className={hover === index ? 'is-hover' : ''}
                  onPointerEnter={() => setHover(index)}
                  onPointerLeave={() => setHover(null)}
                >
                  <th scope="row">
                    <span className={`budget__swatch tone-${index + 1}`} aria-hidden="true" />
                    <span>
                      {item.label}
                      <small>{item.detail}</small>
                    </span>
                  </th>
                  <td>{pesos(item.net)}</td>
                  <td>{pct(item.pct)}</td>
                  <td>{pesos(item.total)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Total · 12 semanas</th>
                <td>{pesos(inv.net)}</td>
                <td>100%</td>
                <td>{pesos(inv.total)}</td>
              </tr>
            </tfoot>
          </table>
          <button type="button" className="text-button" onClick={() => openAssistant('¿Cómo se reparte el presupuesto?', 'presupuesto-distribucion')}>
            {inv.askLabel}
          </button>
        </div>

        <Calculator />

        <div className="investment__grid">
          <ul className="payback">
            {inv.payback.map((item) => (
              <li key={item.value}>
                <strong>{item.value}</strong>
                <p>{item.label}</p>
              </li>
            ))}
          </ul>
          <div className="investment__why">
            <p className="tag">{inv.whyLabel}</p>
            <p>{inv.why}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
