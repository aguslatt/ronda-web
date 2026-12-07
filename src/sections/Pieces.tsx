import { useState } from 'react'
import { concept, pieces as p } from '../content'
import { SectionHead } from '../components/SectionHead'
import { Picture } from '../components/Picture'
import { Refs } from '../components/Refs'

/**
 * Los tres testimoniales, como en la pieza: la persona lee la carta y, al abrirla,
 * el sillón vacío se llena con quien la escribió y su mate recién preparado.
 */
function Stories() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const story = p.stories[active]

  const pick = (index: number) => {
    setActive(index)
    setOpen(false)
  }

  return (
    <div className="stories">
      <div className="stories__head" data-reveal>
        <h3 className="subtitulo">{p.storiesTitle}</h3>
        <p>{p.storiesText}</p>
      </div>
      <div className="stories__tabs" role="group" aria-label={p.storiesTitle}>
        {p.stories.map((item, index) => (
          <button key={item.name} type="button" aria-pressed={index === active} onClick={() => pick(index)}>
            <span>0{index + 3}</span>
            {item.name}
          </button>
        ))}
      </div>
      <article className={`story card${open ? ' is-open' : ''}`} key={story.name}>
        <div className="story__photo">
          <Picture name="sillon-vacio" alt="" sizes="(max-width: 900px) 100vw, 720px" className="story__empty" />
          <Picture name={story.image.name} alt={open ? story.image.alt : ''} sizes="(max-width: 900px) 100vw, 720px" className="story__full" />
          <p className="story__caption" aria-live="polite">
            {open ? `${p.appears} ${story.writer} con un mate recién preparado.` : `${story.reader} está por leer la carta.`}
          </p>
        </div>
        <div className="story__copy">
          <p className="label">
            Testimonial «{story.name}» · {story.people}
          </p>
          <p className="story__question">{story.question}</p>
          <div className="envelope">
            <div className="envelope__letter">
              <p>«{story.letter}»</p>
              <span>— {story.writer}</span>
            </div>
            <span className="envelope__pocket" aria-hidden="true" />
            <span className="envelope__flap" aria-hidden="true" />
            <span className="envelope__seal" aria-hidden="true">
              R
            </span>
          </div>
          <button type="button" className={`btn ${open ? 'btn-linea' : 'btn-rojo'} btn-sm story__toggle`} onClick={() => setOpen((value) => !value)} aria-expanded={open}>
            {open ? p.closeLetter : p.openLetter}
          </button>
          <p className="story__sign">
            {concept.signature.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        </div>
      </article>
    </div>
  )
}

export function Pieces() {
  return (
    <section id={p.id} className="section pieces" aria-labelledby={`${p.id}-titulo`}>
      <div className="wrap">
        <SectionHead number={p.number} eyebrow={p.eyebrow} title={p.title} titleId={`${p.id}-titulo`} text={p.text} />

        <figure className="kv" data-reveal>
          <Picture name={p.keyVisual.name} alt={p.keyVisual.alt} sizes="(max-width: 1260px) 100vw, 1160px" />
          <figcaption>{p.keyVisualCaption}</figcaption>
        </figure>

        <dl className="kv__rules">
          {p.rules.map((rule, index) => (
            <div key={rule.label} data-reveal data-delay={String(index)}>
              <dt className="label">{rule.label}</dt>
              <dd>{rule.text}</dd>
            </div>
          ))}
        </dl>

        <Stories />

        <div className="pieces__list">
          <h3 className="subtitulo" data-reveal>
            {p.listTitle}
          </h3>
          <div className="pieces__groups">
            {p.groups.map((group) => (
              <div key={group.name} className="card pieces__group" data-reveal>
                <p className="label">{group.name}</p>
                <ol>
                  {group.items.map((item) => (
                    <li key={item.n}>
                      <span className="pieces__n">{item.n}</span>
                      <div>
                        <strong>{item.name}</strong>
                        <p>{item.where}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <p className="pieces__ai">{p.aiNote}</p>
        </div>
        <Refs refs={p.refs} />
      </div>
    </section>
  )
}
