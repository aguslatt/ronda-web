import { useId, useState, type KeyboardEvent } from 'react'
import { audience as a, chapters } from '../content'
import { SectionHead } from '../components/SectionHead'
import { Picture } from '../components/Picture'

/** 6.3.5 a 6.3.9: público, clusters y el cambio que busca la comunicación (ahora / luego). */
export function Audience() {
  const [state, setState] = useState(0)
  const id = useId()
  const current = a.states[state]

  const onKey = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const next = state === 0 ? 1 : 0
    setState(next)
    document.getElementById(`${id}-tab-${next}`)?.focus()
  }

  return (
    <section id={a.id} className="lamina lamina--crema audience" aria-labelledby={`${a.id}-titulo`}>
      <div className="wrap">
        <SectionHead refs={a.refs} chapter={chapters.brief} title={a.title} titleId={`${a.id}-titulo`} />

        <div className="audience__top">
          <p className="audience__text">{a.text}</p>
          <div className="audience__size">
            <p className="audience__number">{a.size.value}</p>
            <p>{a.size.label}</p>
          </div>
        </div>

        <div className="clusters">
          <div>
            <p className="tag">{a.clustersLabel}</p>
            <p>{a.clustersText}</p>
          </div>
          {a.clusters.map((cluster) => (
            <article key={cluster.name} className="cluster">
              <p className="cluster__range">{cluster.range}</p>
              <h3 className="cluster__name">{cluster.name}</h3>
              <p className="cluster__aim">{cluster.aim}</p>
            </article>
          ))}
        </div>

        <div className={`shift shift--${current.key}`}>
          <div className="shift__head">
            <p className="shift__question">{a.switchLabel}</p>
            <div className="shift__tabs" role="tablist" aria-label={a.switchLabel} onKeyDown={onKey}>
              {a.states.map((item, index) => (
                <button
                  key={item.key}
                  id={`${id}-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={index === state}
                  aria-controls={`${id}-panel`}
                  tabIndex={index === state ? 0 : -1}
                  onClick={() => setState(index)}
                >
                  {item.tab}
                </button>
              ))}
            </div>
          </div>
          <div className="shift__body">
            <dl id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${state}`} className="shift__rows" key={current.key}>
              {current.rows.map((row) => (
                <div key={row.verb} className="shift__row">
                  <dt>{row.verb}</dt>
                  <dd>{row.text}</dd>
                </div>
              ))}
            </dl>
            <figure className="shift__set">
              <span className="shift__disc" aria-hidden="true" />
              {a.states.map((item, index) => (
                <Picture
                  key={item.key}
                  name={item.image.name}
                  alt={index === state ? item.image.alt : ''}
                  aria-hidden={index === state ? undefined : true}
                  sizes="(min-width: 900px) 34vw, 80vw"
                  className={index === state ? 'is-on' : ''}
                />
              ))}
            </figure>
          </div>
        </div>

        <div className="action">
          <p className="tag">{a.actionLabel}</p>
          <p className="action__text">{a.action}</p>
        </div>
      </div>
    </section>
  )
}
