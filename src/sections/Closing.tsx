import { closing as c, site } from '../content'
import { Picture } from '../components/Picture'
import { Cinta } from '../components/Cinta'
import { openAuthors } from '../components/authorsBus'
import { openAssistant } from '../assistant/bus'

/** Cierre en rojo, como la firma de las piezas. */
export function Closing() {
  return (
    <section id={c.id} className="closing" aria-labelledby={`${c.id}-titulo`}>
      <Cinta tone="oscuro" />
      <div className="wrap closing__inner">
        <Picture name={site.logoLight.name} alt={site.logoLight.alt} sizes="220px" className="closing__logo" />
        <h2 id={`${c.id}-titulo`} className="closing__title" data-reveal>
          {c.lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>
        <p className="closing__sub" data-reveal data-delay="1">
          {c.sub}
        </p>
        <div className="closing__actions" data-reveal data-delay="2">
          <a className="btn btn-crema" href={site.landingUrl} target="_blank" rel="noopener">
            {site.landingLabel}
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
          <button type="button" className="btn closing__ghost" onClick={() => openAuthors()}>
            {c.authorsCta}
          </button>
          <button type="button" className="btn closing__ghost" onClick={() => openAssistant()}>
            Preguntale a Ronda
          </button>
        </div>
        <ul className="closing__team">
          {c.team.map((person) => (
            <li key={person.name}>
              <strong>{person.name}</strong>
              <span>{person.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
