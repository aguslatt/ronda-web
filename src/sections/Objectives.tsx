import { objectives as o } from '../content'
import { SectionHead } from '../components/SectionHead'
import { Disclosure } from '../components/Disclosure'
import { Refs } from '../components/Refs'

export function Objectives() {
  return (
    <section id={o.id} className="section section--papel objectives" aria-labelledby={`${o.id}-titulo`}>
      <div className="wrap">
        <SectionHead number={o.number} eyebrow={o.eyebrow} title={o.title} titleId={`${o.id}-titulo`} />

        <ol className="objectives__cards">
          {o.cards.map((card, index) => (
            <li key={card.tag} className="card objective" data-reveal data-delay={String(index)}>
              <span className="objective__tag">{card.tag}</span>
              <strong className="objective__value">{card.value}</strong>
              <p className="objective__text">{card.text}</p>
              {card.detail && <p className="objective__detail">{card.detail}</p>}
              <Refs refs={card.refs} />
            </li>
          ))}
        </ol>

        <div className="systems">
          <h3 className="subtitulo" data-reveal>
            {o.systemsTitle}
          </h3>
          <ul className="systems__list">
            {o.systems.map((system, index) => (
              <li key={system.name} data-reveal data-delay={String(index)}>
                <span className="label">{system.name}</span>
                <strong>{system.value}</strong>
                <p>{system.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="change" data-reveal>
          <h3 className="subtitulo">{o.changeTitle}</h3>
          <div className="change__table" role="table" aria-label={o.changeTitle}>
            <div className="change__row change__row--head" role="row">
              <span role="columnheader">{o.changeLabels.today}</span>
              <span role="columnheader">{o.changeLabels.target}</span>
            </div>
            {o.change.map((row) => (
              <div key={row.today} className="change__row" role="row">
                <span role="cell">{row.today}</span>
                <span role="cell">{row.target}</span>
              </div>
            ))}
          </div>
        </div>

        <Disclosure summary={o.measure.summary}>
          <ul className="bullets">
            {o.measure.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Disclosure>
        <Refs refs={o.refs} />
      </div>
    </section>
  )
}
