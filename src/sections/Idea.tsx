import { idea as i, site } from '../content'
import { SectionHead } from '../components/SectionHead'
import { Picture } from '../components/Picture'
import { Refs } from '../components/Refs'
import { Postcard } from '../interactive/Postcard'
import { CountUp } from '../interactive/CountUp'

/** El buzón rojo de la isla, dibujado como ícono. */
function Mailbox() {
  return (
    <svg className="mailbox" viewBox="0 0 120 150" aria-hidden="true" focusable="false">
      <rect x="22" y="14" width="76" height="102" rx="16" fill="var(--rojo)" />
      <rect x="22" y="14" width="76" height="34" rx="16" fill="var(--rojo-2)" />
      <rect x="36" y="58" width="48" height="8" rx="4" fill="var(--cuero)" opacity=".7" />
      <path d="M44 84h32M44 96h22" stroke="var(--blanco)" strokeWidth="4" strokeLinecap="round" opacity=".85" />
      <rect x="52" y="116" width="16" height="26" fill="var(--cuero)" />
      <rect x="34" y="140" width="52" height="6" rx="3" fill="var(--cuero)" />
      <rect x="47" y="2" width="38" height="28" rx="3" fill="var(--blanco)" transform="rotate(-8 66 16)" />
      <path d="M50 8l16 10 16-14" fill="none" stroke="var(--kraft-2)" strokeWidth="2.5" transform="rotate(-8 66 16)" />
    </svg>
  )
}

export function Idea() {
  return (
    <section id={i.id} className="section section--kraft idea" aria-labelledby={`${i.id}-titulo`}>
      <div className="wrap">
        <div className="idea__top">
          <SectionHead number={i.number} eyebrow={i.eyebrow} title={i.title} titleId={`${i.id}-titulo`} text={i.text} />
          <Mailbox />
        </div>

        <ol className="steps">
          {i.steps.map((step, index) => (
            <li key={step.title} className="card" data-reveal data-delay={String(index)}>
              <span className="steps__n">0{index + 1}</span>
              <strong>{step.title}</strong>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <Postcard />

        <div className="idea__grid">
          <div className="idea__where">
            <h3 className="subtitulo" data-reveal>
              {i.whereTitle}
            </h3>
            <ul>
              {i.where.map((item, index) => (
                <li key={item.name} data-reveal data-delay={String(index)}>
                  <span className="label">{item.place}</span>
                  <strong>{item.name}</strong>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <figure className="idea__kiosk" data-reveal>
            <Picture name={i.kiosk.image.name} alt={i.kiosk.image.alt} sizes="(max-width: 900px) 100vw, 640px" />
            <figcaption>{i.kiosk.caption}</figcaption>
          </figure>
        </div>

        <ul className="idea__numbers">
          {i.numbers.map((number) => (
            <li key={number.label} data-reveal>
              <strong>
                <CountUp value={number.value} />
              </strong>
              <span>{number.label}</span>
            </li>
          ))}
        </ul>

        <div className="idea__foot">
          <a className="btn btn-rojo" href={site.landingUrl} target="_blank" rel="noopener">
            {site.landingLabel}
            <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
              <path d="M7 13L13 7M8 7h5v5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
          <Refs refs={i.refs} />
        </div>
      </div>
    </section>
  )
}
