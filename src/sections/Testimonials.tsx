import { useId, useState, type KeyboardEvent } from 'react'
import { chapters, site, testimonials as t } from '../content'
import { SectionHead } from '../components/SectionHead'
import { VideoPlayer } from '../components/VideoPlayer'
import { Picture } from '../components/Picture'

/**
 * Piezas 3 a 5: los tres testimoniales. Cada uno muestra la pregunta de la entrevista,
 * el video y la carta completa, tal como está en el guion (apartado 7.8).
 */
export function Testimonials() {
  const [active, setActive] = useState(0)
  const id = useId()
  const story = t.stories[active]

  const onKey = (event: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 }
    if (!(event.key in keys)) return
    event.preventDefault()
    const next = (active + keys[event.key] + t.stories.length) % t.stories.length
    setActive(next)
    document.getElementById(`${id}-tab-${next}`)?.focus()
  }

  return (
    <section id={t.id} className="lamina lamina--rojo testimonials" aria-labelledby={`${t.id}-titulo`}>
      <div className="wrap">
        <SectionHead refs={t.refs} chapter={chapters.creative} title={t.title} titleId={`${t.id}-titulo`} />
        <p className="lamina__lede">{t.text}</p>

        <div className="stories__tabs" role="tablist" aria-label={t.title} onKeyDown={onKey}>
          {t.stories.map((item, index) => (
            <button
              key={item.key}
              id={`${id}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-controls={`${id}-panel`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
            >
              <span className="stories__set" aria-hidden="true">
                <span className="stories__disc" />
                <Picture name={item.sofa} alt="" sizes="(min-width: 900px) 24vw, 30vw" />
              </span>
              <span className="stories__piece">{item.piece}</span>
              <strong>{item.name}</strong>
              <span className="stories__people">{item.people}</span>
            </button>
          ))}
        </div>

        <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="story" key={story.key}>
          <div className="story__ask">
            <p className="story__who">{t.interviewer}</p>
            <p className="story__question">{story.question}</p>
            <p className="story__answer">
              <span className="story__who">{story.reader}</span> {story.answer}
            </p>
          </div>

          <VideoPlayer video={story.video} resetKey={story.key} className="story__video" />

          <article className="letter" aria-label={`${t.letterLabel}: ${story.name}`}>
            <header className="letter__head">
              <Picture name={site.logo.name} alt={site.brand} sizes="96px" className="letter__logo" />
              <span className="letter__stamp" aria-hidden="true" />
            </header>
            {story.letter.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <footer className="letter__end">
              <p>{story.ending}</p>
              <p className="letter__sign">
                <strong>{t.signature[0]}</strong> {t.signature[1]}
              </p>
            </footer>
          </article>
        </div>
      </div>
    </section>
  )
}
