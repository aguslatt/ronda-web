import { useState, type CSSProperties } from 'react'
import { investment as inv } from '../content'
import { SectionHead } from '../components/SectionHead'
import { Refs } from '../components/Refs'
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
    <section id={inv.id} className="section section--papel investment" aria-labelledby={`${inv.id}-titulo`}>
      <div className="wrap">
        <SectionHead number={inv.number} eyebrow={inv.eyebrow} title={inv.title} titleId={`${inv.id}-titulo`} />

        <div className="investment__top">
          <div className="total" data-reveal>
            <span className="label">{inv.totalLabel}</span>
            <strong className="total__value">
              <CountUp value={pesos(inv.total)} duration={1800} />
            </strong>
            <p>{inv.totalNote}</p>
            <p className="total__net">
              Neto: <strong>{pesos(inv.net)}</strong>. {inv.netNote}
            </p>
          </div>
          <p className="investment__method" data-reveal data-delay="1">
            {inv.method}
          </p>
        </div>

        <div ref={ref} className={`budget card${inView ? ' is-in' : ''}`}>
          <h3 className="subtitulo">{inv.distributionTitle}</h3>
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
          <button type="button" className="btn btn-linea btn-sm" onClick={() => openAssistant('¿Cómo se reparte el presupuesto?', 'presupuesto-distribucion')}>
            {inv.askLabel}
          </button>
        </div>

        <Calculator />

        <div className="investment__grid">
          <div className="payback">
            <h3 className="subtitulo" data-reveal>
              {inv.paybackTitle}
            </h3>
            <ul>
              {inv.payback.map((item, index) => (
                <li key={item.value} data-reveal data-delay={String(index)}>
                  <strong>{item.value}</strong>
                  <p>{item.label}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="investment__why card" data-reveal>
            <h3 className="subtitulo">{inv.whyTitle}</h3>
            <p>{inv.why}</p>
          </div>
        </div>
        <Refs refs={inv.refs} />
      </div>
    </section>
  )
}
