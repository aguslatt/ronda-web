import type { CSSProperties } from 'react'
import { brand as b } from '../content'
import { SectionHead } from '../components/SectionHead'
import { Picture } from '../components/Picture'
import { Refs } from '../components/Refs'

export function Brand() {
  return (
    <section id={b.id} className="section section--papel brand" aria-labelledby={`${b.id}-titulo`}>
      <div className="wrap">
        <SectionHead number={b.number} eyebrow={b.eyebrow} title={b.title} titleId={`${b.id}-titulo`} text={b.text} />

        <div className="brand__grid">
          <ul className="brand__anchors">
            {b.anchors.map((anchor, index) => (
              <li key={anchor.label} data-reveal data-delay={String(index)}>
                <span className="label">{anchor.label}</span>
                <p>{anchor.text}</p>
              </li>
            ))}
          </ul>

          <article className="brand__product card" data-reveal>
            <div className="brand__pack">
              <Picture name={b.product.image.name} alt={b.product.image.alt} sizes="(max-width: 700px) 40vw, 220px" />
            </div>
            <div className="brand__product-copy">
              <p className="label">Producto</p>
              <h3 className="brand__product-name">
                {b.product.name} <span>{b.product.formats}</span>
              </h3>
              <ul className="brand__facts">
                {b.product.facts.map((fact) => (
                  <li key={fact.value}>
                    <strong>{fact.value}</strong>
                    <p>{fact.label}</p>
                  </li>
                ))}
              </ul>
              <dl className="brand__benefits">
                {b.product.benefits.map((benefit) => (
                  <div key={benefit.label}>
                    <dt>{benefit.label}</dt>
                    <dd>{benefit.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>

          <div className="brand__assoc" data-reveal>
            <h3 className="subtitulo">{b.associationsTitle}</h3>
            <ul className="bars">
              {b.associations.map((item) => (
                <li key={item.label} style={{ '--v': item.value } as CSSProperties}>
                  <span className="bars__label">{item.label}</span>
                  <span className="bars__track" aria-hidden="true">
                    <span />
                  </span>
                  <strong>{item.display}</strong>
                </li>
              ))}
            </ul>
            <p className="refs">{b.associationsNote}</p>
          </div>
        </div>

        <p className="brand__signature" data-reveal>
          {b.signature}
        </p>
        <Refs refs={b.refs} />
      </div>
    </section>
  )
}
