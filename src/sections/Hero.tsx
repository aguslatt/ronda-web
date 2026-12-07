import { Fragment, useEffect, useState } from 'react'
import { hero, site } from '../content'
import { Picture } from '../components/Picture'
import { useScrollProgress } from '../interactive/useScrollProgress'

/**
 * Portada: la serie gráfica de la campaña, en vivo. El sillón queda quieto y, a medida
 * que se baja, se llena: vacío, amigas, abuela y nieta, padre e hijo. Los textos son
 * los de cada gráfica; las fotos, las del set, alineadas para que el sillón no se mueva.
 */
export function Hero() {
  const [ref, progress] = useScrollProgress<HTMLElement>()
  const total = hero.steps.length
  const step = Math.min(total - 1, Math.floor(progress * total * 0.999))
  const current = hero.steps[step]
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const jump = (index: number) => {
    const element = ref.current
    if (!element) return
    const span = element.offsetHeight - window.innerHeight
    const top = element.getBoundingClientRect().top + window.scrollY + span * ((index + 0.5) / total)
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <section id="inicio" ref={ref} className="hero" aria-labelledby="hero-title" style={{ ['--steps' as string]: total }}>
      <div className="hero__stage">
        <div className="hero__piece">
          <Picture name={site.logoLight.name} alt={site.brand} sizes="140px" priority className="hero__logo" />
          <p className="hero__headline" key={step} aria-live="polite">
            {current.headline.split(' ').map((word, i) => (
              <Fragment key={i}>
                {i > 0 && ' '}
                <span className="hero__word" style={{ ['--i' as string]: i }}>
                  <span>{word}</span>
                </span>
              </Fragment>
            ))}
          </p>
          <p className="hero__triad" key={`t-${step}`}>
            <span>{current.triad[0]}</span>
            <strong>{current.triad[1]}</strong>
            <span>{current.triad[2]}</span>
          </p>
        </div>

        <div className="hero__set">
          <span className="hero__disc" aria-hidden="true" />
          <span className="hero__floor" aria-hidden="true" />
          {hero.steps.map((item, index) => (
            <Picture
              key={item.image.name}
              name={item.image.name}
              alt={index === step ? item.image.alt : ''}
              aria-hidden={index === step ? undefined : true}
              sizes="(orientation: portrait) 92vw, 50vw"
              priority
              className={`hero__cut${index === step ? ' is-on' : ''}`}
            />
          ))}
        </div>

        <div className="hero__foot">
          <div className="hero__id">
            <h1 id="hero-title">{site.title}</h1>
            <p>{site.period}</p>
          </div>
          <ol className="hero__steps" aria-label="Serie gráfica">
            {hero.steps.map((item, index) => (
              <li key={item.image.name}>
                <button
                  type="button"
                  aria-current={index === step ? 'step' : undefined}
                  aria-label={`Gráfica ${index + 1} de ${total}: ${item.headline}`}
                  onClick={() => jump(index)}
                >
                  <span className="hero__tick" style={{ ['--fill' as string]: Math.max(0, Math.min(1, progress * total - index)) }} />
                </button>
              </li>
            ))}
          </ol>
          <a className="hero__cta" href={hero.cta.href}>
            {hero.cta.label}
          </a>
        </div>
      </div>
    </section>
  )
}
