import { chapters, insight as i } from '../content'
import { SectionHead } from '../components/SectionHead'
import { Picture } from '../components/Picture'

/** 6.3.10 y 6.3.11: el insight y el punto más importante a comunicar, sobre el sillón vacío. */
export function Insight() {
  return (
    <section id={i.id} className="lamina lamina--cuero insight" aria-labelledby={`${i.id}-titulo`}>
      <div className="wrap insight__inner">
        <SectionHead refs={i.refs} chapter={chapters.brief} title={`${i.label}.`} titleId={`${i.id}-titulo`} tone="oscuro" />
        <div className="insight__grid">
          <div>
            <p className="insight__lead">{i.lead}</p>
            <p className="insight__line">{i.line}</p>
            <p className="insight__text">{i.text}</p>
          </div>
          <figure className="insight__set">
            <span className="insight__disc" aria-hidden="true" />
            <Picture name="cut-sofa-vacio" alt="El sillón del set de la campaña, vacío." sizes="(min-width: 900px) 40vw, 90vw" />
          </figure>
        </div>
        <div className="insight__key">
          <p className="tag">{i.keyPointLabel}</p>
          <p className="insight__point">{i.keyPoint}</p>
        </div>
      </div>
    </section>
  )
}
