import type { CSSProperties } from 'react'
import { hero, site } from '../content'
import { openPresentation } from '../presentation/bus'
import { Picture } from '../components/Picture'
import { CountUp } from '../interactive/CountUp'
import { useScrollProgress } from '../interactive/useScrollProgress'

/**
 * Portada con scroll: el sillón se llena.
 * La escena queda fija y cada tramo de scroll suma gente al sillón y cambia el titular,
 * con las frases del sistema gráfico de la campaña.
 */
export function Hero() {
  const [trackRef, progress] = useScrollProgress<HTMLDivElement>()
  const total = hero.steps.length
  const step = Math.min(total - 1, Math.floor(progress * total * 0.999))

  const goTo = (index: number) => {
    const track = trackRef.current
    if (!track) return
    const span = track.offsetHeight - window.innerHeight
    const top = track.getBoundingClientRect().top + window.scrollY + (span * (index + 0.5)) / total
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <section id="inicio" className="hero" aria-labelledby="inicio-titulo" style={{ '--p': progress } as CSSProperties}>
      <div ref={trackRef} className="hero__track">
        <div className="hero__sticky">
          <div className="hero__photos" aria-hidden="true">
            {hero.slides.map((slide, i) => (
              <Picture
                key={slide.name}
                name={slide.name}
                alt=""
                sizes="100vw"
                priority={i === 0}
                className={i === step ? 'is-active' : i < step ? 'is-past' : ''}
              />
            ))}
          </div>

          <div className="wrap hero__copy">
            <Picture name={site.logo.name} alt={site.logo.alt} sizes="200px" priority className="hero__logo" />
            <p className="kicker hero__kicker">{hero.kicker}</p>

            <div className="hero__lines">
              {hero.steps.map((item, i) => {
                const Tag = i === 0 ? 'h1' : 'p'
                return (
                  <div key={item.headline} className={`hero__line${i === step ? ' is-active' : ''}`} aria-hidden={i === step ? undefined : true}>
                    <Tag id={i === 0 ? 'inicio-titulo' : undefined} className={`hero__title${i === 0 ? ' hero__title--main' : ''}`}>
                      {item.headline}
                    </Tag>
                    {item.triad ? (
                      <p className="hero__triad">
                        <span>{item.triad[0]}</span>
                        <strong>{item.triad[1]}</strong>
                        <span>{item.triad[2]}</span>
                      </p>
                    ) : (
                      <div className="hero__intro">
                        <p className="hero__lede">{hero.lede}</p>
                        <div className="hero__actions">
                          <a className="btn btn-rojo" href={hero.cta.href}>
                            {hero.cta.label}
                            <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                              <path d="M10 4v12M5 11l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </a>
                          <button type="button" className="btn btn-linea" onClick={() => openPresentation()}>
                            {hero.present}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          <div className="hero__meter">
            <span className="hero__meter-label">{step === 0 ? hero.scrollHint : hero.slidesCaption}</span>
            <span className="hero__meter-steps" role="group" aria-label="Escenas de la portada">
              {hero.steps.map((item, i) => (
                <button
                  key={item.headline}
                  type="button"
                  aria-label={`Escena ${i + 1} de ${total}`}
                  aria-current={i === step ? 'step' : undefined}
                  className={i <= step ? 'is-on' : ''}
                  onClick={() => goTo(i)}
                />
              ))}
            </span>
          </div>
        </div>
      </div>

      <div className="wrap">
        <ul className="hero__facts">
          {hero.facts.map((fact) => (
            <li key={fact.unit} data-reveal>
              <strong>
                <CountUp value={fact.value} /> <span className="hero__unit">{fact.unit}</span>
              </strong>
              <p>{fact.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
