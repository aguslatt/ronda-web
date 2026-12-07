import { concept as c } from '../content'
import { Refs } from '../components/Refs'
import { Bill } from '../interactive/Bill'

export function Concept() {
  return (
    <section id={c.id} className="section concept" aria-labelledby={`${c.id}-titulo`}>
      <div className="wrap">
        <header className="concept__head">
          <p className="kicker" data-reveal="fade">
            <span className="kicker__number">{c.number}</span>
            <span aria-hidden="true">·</span>
            {c.eyebrow}
          </p>
          <p className="concept__origin" data-reveal>
            {c.origin}
          </p>
          <h2 id={`${c.id}-titulo`} className="concept__title" data-reveal>
            {c.title}
          </h2>
          <p className="bajada concept__text" data-reveal data-delay="1">
            {c.text}
          </p>
        </header>

        <div className="concept__sign" data-reveal>
          <span className="label">{c.signatureLabel}</span>
          <p>
            {c.signature.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        </div>

        <Bill />

        <div className="concept__key card" data-reveal>
          <span className="label">{c.keyPointLabel}</span>
          <p>{c.keyPoint}</p>
        </div>

        <div className="concept__grid">
          <div className="concept__reasons">
            <h3 className="subtitulo" data-reveal>
              {c.reasonTitle}
            </h3>
            <ol>
              {c.reasons.map((reason, index) => (
                <li key={reason.title} data-reveal data-delay={String(index)}>
                  <span className="concept__n">0{index + 1}</span>
                  <div>
                    <strong>{reason.title}</strong>
                    <p>{reason.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="concept__note">{c.reasonNote}</p>
          </div>

          <div className="concept__tone card" data-reveal>
            <h3 className="subtitulo">{c.toneTitle}</h3>
            <p className="concept__tone-lead">{c.tone}</p>
            <ul className="registers">
              {c.registers.map((register) => (
                <li key={register.name}>
                  <strong>{register.name}</strong> <span>{register.use}</span>
                  <p>{register.text}</p>
                </li>
              ))}
            </ul>
            <ul className="donts">
              {c.donts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <Refs refs={c.refs} />
      </div>
    </section>
  )
}
