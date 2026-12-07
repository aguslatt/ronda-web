import { findings as f } from '../content'
import { SectionHead } from '../components/SectionHead'
import { Disclosure } from '../components/Disclosure'
import { Refs } from '../components/Refs'
import { GuessGame } from '../interactive/GuessGame'

export function Findings() {
  return (
    <section id={f.id} className="section findings" aria-labelledby={`${f.id}-titulo`}>
      <div className="wrap">
        <div className="findings__grid">
          <div className="findings__intro">
            <SectionHead number={f.number} eyebrow={f.eyebrow} title={f.title} titleId={`${f.id}-titulo`} text={f.text} />
            <Disclosure summary={f.method.summary}>
              <ul className="bullets">
                {f.method.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Disclosure>
          </div>
          <GuessGame />
        </div>

        <div className="conclusions">
          <h3 className="subtitulo" data-reveal>
            {f.conclusionsTitle}
          </h3>
          <ol className="conclusions__list">
            {f.conclusions.map((item, index) => (
              <li key={item.title} data-reveal data-delay={String(index)}>
                <span className="conclusions__n">0{index + 1}</span>
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
          <Refs refs={f.refs} />
        </div>
      </div>
    </section>
  )
}
