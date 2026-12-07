import { chapters, insight as i } from '../content'
import { SectionHead } from '../components/SectionHead'
import { Picture } from '../components/Picture'

/** 6.3.10 y 6.3.11: el insight y el punto más importante a comunicar, sobre el sillón vacío. */
export function Insight() {
  return (
    <section id={i.id} className="lamina lamina--cuero insight" aria-labelledby={`${i.id}-titulo`}>
      <Picture name="sillon-vacio" alt="" sizes="100vw" className="insight__photo" />
      <div className="wrap insight__inner">
        <SectionHead refs={i.refs} chapter={chapters.brief} title={`${i.label}.`} titleId={`${i.id}-titulo`} tone="oscuro" />
        <p className="insight__lead">{i.lead}</p>
        <p className="insight__line">{i.line}</p>
        <p className="insight__text">{i.text}</p>
        <div className="insight__key">
          <p className="tag">{i.keyPointLabel}</p>
          <p className="insight__point">{i.keyPoint}</p>
        </div>
      </div>
    </section>
  )
}
