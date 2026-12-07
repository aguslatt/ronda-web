import type { CSSProperties } from 'react'
import { chapters, objectives as o } from '../content'
import { SectionHead } from '../components/SectionHead'
import { Picture } from '../components/Picture'
import { CountUp } from '../interactive/CountUp'
import { useInView } from '../hooks/useInView'

const pct = (value: number) => `${value.toLocaleString('es-AR', { maximumFractionDigits: 1 })}%`

/** 6.3.1 a 6.3.4: objetivos de marketing y comunicación, metas de la encuesta y producto. */
export function Objectives() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3)

  return (
    <section id={o.id} className="lamina lamina--verde objectives" aria-labelledby={`${o.id}-titulo`}>
      <div className="wrap">
        <SectionHead refs={o.refs} chapter={chapters.brief} title={o.title} titleId={`${o.id}-titulo`} />

        <div className="objectives__grid">
          {o.cards.map((card) => (
            <article key={card.tag} className="goal">
              <p className="tag">{card.tag}</p>
              <p className="goal__value">
                <CountUp value={card.value} />
              </p>
              <p className="goal__text">{card.text}</p>
            </article>
          ))}
        </div>

        <div className="jtbd">
          <p className="tag">{o.jtbdLabel}</p>
          <p className="jtbd__text">{o.jtbd}</p>
        </div>

        <div ref={ref} className={`meters${inView ? ' is-in' : ''}`}>
          <p className="tag">{o.goalsTitle}</p>
          <ul>
            {o.goals.map((goal) => (
              <li key={goal.label} style={{ '--from': goal.from, '--to': goal.to } as CSSProperties}>
                <span className="meters__label">{goal.label}</span>
                <span className="meters__track" aria-hidden="true">
                  <span className="meters__from" />
                  <span className="meters__to" />
                </span>
                <span className="meters__values">
                  <span>
                    {o.goalsLabels.from} <strong>{pct(goal.from)}</strong>
                  </span>
                  <span className="meters__meta">
                    {o.goalsLabels.to} <strong>{pct(goal.to)}</strong>
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p className="note">{o.goalsNote}</p>
        </div>

        <div className="product">
          <Picture name={o.product.image.name} alt={o.product.image.alt} sizes="(min-width: 900px) 260px, 50vw" className="product__pack" />
          <div className="product__body">
            <p className="tag">{o.product.label}</p>
            <h3 className="product__name">
              {o.product.name} <span>{o.product.formats}</span>
            </h3>
            <ul className="product__facts">
              {o.product.facts.map((fact) => (
                <li key={fact.value}>
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </li>
              ))}
            </ul>
            <dl className="product__benefits">
              {o.product.benefits.map((benefit) => (
                <div key={benefit.label}>
                  <dt>{benefit.label}</dt>
                  <dd>{benefit.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
