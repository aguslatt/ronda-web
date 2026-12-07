import { chapters, findings as f } from '../content'
import { SectionHead } from '../components/SectionHead'
import { Disclosure } from '../components/Disclosure'
import { GuessGame } from '../interactive/GuessGame'

/** 6.1 Diagnóstico: la pregunta de la investigación, los datos y las cuatro conclusiones. */
export function Findings() {
  return (
    <section id={f.id} className="lamina lamina--crema diagnosis" aria-labelledby={`${f.id}-titulo`}>
      <div className="wrap">
        <SectionHead refs={f.refs} chapter={chapters.brief} title={f.title} titleId={`${f.id}-titulo`} />
        <p className="diagnosis__question">{f.question}</p>

        <GuessGame />

        <ul className="diagnosis__list">
          {f.conclusions.map((item) => (
            <li key={item.lead}>
              <p className="diagnosis__lead">{item.lead}</p>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>

        <div className="diagnosis__foot">
          <p className="diagnosis__synthesis">{f.synthesis}</p>
          <div className="diagnosis__type">
            <p className="tag">{f.campaignTypeLabel}</p>
            <p>{f.campaignType}</p>
            <Disclosure summary={f.method.summary}>
              <ul>
                {f.method.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Disclosure>
          </div>
        </div>
      </div>
    </section>
  )
}
