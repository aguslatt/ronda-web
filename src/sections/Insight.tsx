import { insight as i } from '../content'
import { Picture } from '../components/Picture'
import { Refs } from '../components/Refs'
import { Excuses } from '../interactive/Excuses'

/** El insight a pantalla completa, sobre el sillón vacío. */
export function Insight() {
  return (
    <section id={i.id} className="insight" aria-labelledby={`${i.id}-titulo`}>
      <div className="wrap insight__inner">
        <p className="kicker" data-reveal="fade">
          <span className="kicker__number">{i.number}</span>
          <span aria-hidden="true">·</span>
          {i.eyebrow}
        </p>
        <h2 id={`${i.id}-titulo`} className="insight__title" data-reveal>
          {i.lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>
        <p className="insight__marked" data-reveal data-delay="1">
          {i.marked}
        </p>
        <p className="insight__bridge" data-reveal data-delay="2">
          {i.bridge}
        </p>
        <Excuses />
        <Refs refs={i.refs} />
      </div>
      <Picture name={i.image.name} alt={i.image.alt} sizes="(max-width: 1400px) 100vw, 1400px" className="insight__photo" />
    </section>
  )
}
