import { closing as c, site } from '../content'
import { Picture } from '../components/Picture'
import { openAuthors } from '../components/authorsBus'

/** Cierre en rojo, con la firma de las piezas, los mandatorios y las responsables. */
export function Closing() {
  return (
    <section id={c.id} className="closing" aria-labelledby={`${c.id}-titulo`}>
      <div className="wrap">
        <div className="closing__row">
          <Picture name={site.logoLight.name} alt={site.logoLight.alt} sizes="160px" className="closing__logo" />
          <span>{site.boardTag}</span>
        </div>
        <div className="closing__hero">
          <div>
            <h2 id={`${c.id}-titulo`} className="closing__title">
              {c.lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
            <p className="closing__sub">{c.sub}</p>
          </div>
          <figure className="closing__set">
            <span className="closing__disc" aria-hidden="true" />
            <Picture name="cut-sofa-padre-hijo" alt="Facundo y su papá, Guillermo, comparten un mate en el sillón." sizes="(min-width: 900px) 40vw, 90vw" />
          </figure>
        </div>
        <div className="closing__grid">
          <div>
            <p className="closing__tag">{c.teamLabel}</p>
            <ul className="closing__team">
              {c.team.map((person) => (
                <li key={person.name}>
                  <strong>{person.name}</strong>
                  <span>{person.role}</span>
                </li>
              ))}
            </ul>
            <div className="closing__actions">
              <a className="btn btn-crema" href={site.landingUrl} target="_blank" rel="noopener">
                {site.landingLabel}
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
              <button type="button" className="btn closing__ghost" onClick={() => openAuthors()}>
                {c.authorsCta}
              </button>
            </div>
          </div>
          <div>
            <p className="closing__tag">{c.mandatoryLabel}</p>
            {c.mandatory.map((item) => (
              <p key={item} className="closing__legal">
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
