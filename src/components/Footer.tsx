import { contact, credits, site } from '../content'
import { openAuthors } from './authorsBus'
import { openPresentation } from '../presentation/bus'

export function Footer() {
  const a = credits.academic
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__main">
          <p className="site-footer__title">
            {site.campaign}. <span>{site.label}</span>
          </p>
          <p>
            {a.authors.join(' y ')}. {a.program}, {a.university}, {a.year}.
          </p>
          <p>
            {contact.label}: <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <div className="site-footer__links">
            <a href={site.landingUrl} target="_blank" rel="noopener">
              {site.landingLabel}
            </a>
            <button type="button" onClick={() => openAuthors()}>
              Las autoras
            </button>
            <button type="button" onClick={() => openPresentation()}>
              Modo presentación
            </button>
            <a href="#inicio">Volver arriba</a>
          </div>
        </div>
        <div className="site-footer__credits">
          <p>{credits.disclaimer}</p>
          <p>
            {credits.brandAssets}{' '}
            <a href={credits.brandUrl} target="_blank" rel="noopener">
              yerbamateromance.com.ar
            </a>
            .
          </p>
          <p>{credits.photos}</p>
          <p>{credits.media}</p>
          <p>{credits.type}</p>
        </div>
      </div>
    </footer>
  )
}
