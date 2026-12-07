import { contact, faqSection as f } from '../content'
import kb from '../data/ronda-kb.json'
import { byId, suggestions, type KbAnswer } from '../assistant/match'
import { openAssistant } from '../assistant/bus'
import { SectionHead } from '../components/SectionHead'
import { Refs } from '../components/Refs'

export function Faq() {
  const featured = ((kb as { featured?: string[] }).featured ?? []).map(byId).filter((item): item is KbAnswer => item !== undefined)
  const items = featured.length ? featured : suggestions()

  return (
    <section id={f.id} className="section faq" aria-labelledby={`${f.id}-titulo`}>
      <div className="wrap faq__grid">
        <div>
          <SectionHead number={f.number} eyebrow={f.eyebrow} title={f.title} titleId={`${f.id}-titulo`} text={f.text} />
          <aside className="faq__ask card" data-reveal>
            <h3 className="subtitulo">{f.askTitle}</h3>
            <p>{f.askText}</p>
            <div className="faq__ask-actions">
              <button type="button" className="btn btn-rojo btn-sm" onClick={() => openAssistant()}>
                {f.askCta}
              </button>
              <a className="faq__mail" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </div>
          </aside>
        </div>
        <div className="faq__list">
          {items.map((item) => (
            <details key={item.id} className="faq__item" data-reveal>
              <summary>
                <span>{item.question}</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <div className="faq__answer">
                <p>{item.answer}</p>
                <Refs refs={item.refs} />
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
