import { useState } from 'react'
import { chapters, keyVisual as k, pieces } from '../content'
import { SectionHead } from '../components/SectionHead'
import { Picture } from '../components/Picture'
import { openViewer } from '../viewer/bus'

/** 7.6: el key visual con sus reglas marcadas sobre la imagen, y la serie gráfica. */
export function KeyVisual() {
  const [spot, setSpot] = useState(1)
  const series = pieces.groups[0].items.find((item) => item.n === '7 a 10')!

  return (
    <section id={k.id} className="lamina lamina--verde keyvisual" aria-labelledby={`${k.id}-titulo`}>
      <div className="wrap">
        <SectionHead refs={k.refs} chapter={chapters.creative} title={k.title} titleId={`${k.id}-titulo`} />
        <p className="lamina__lede">{k.text}</p>

        <div className="kv">
          <figure className="kv__figure">
            <Picture name={k.image.name} alt={k.image.alt} sizes="(min-width: 1100px) 66vw, 100vw" />
            {k.spots.map((item, index) => (
              <button
                key={item.label}
                type="button"
                className="kv__spot"
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                aria-pressed={index === spot}
                aria-label={item.label}
                onClick={() => setSpot(index)}
              >
                <span aria-hidden="true">{index + 1}</span>
              </button>
            ))}
            <figcaption className="kv__caption">{k.caption}</figcaption>
          </figure>
          <div className="kv__notes">
            <p className="note">{k.hint}</p>
            <ol className="kv__list">
              {k.spots.map((item, index) => (
                <li key={item.label} className={index === spot ? 'is-on' : ''}>
                  <button type="button" onClick={() => setSpot(index)} aria-pressed={index === spot}>
                    <span className="kv__n" aria-hidden="true">
                      {index + 1}
                    </span>
                    <strong>{item.label}</strong>
                  </button>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
            <p className="kv__sharp">{k.sharp}</p>
          </div>
        </div>

        <div className="series">
          <p className="tag">{k.seriesLabel}</p>
          <ul className="series__list">
            {k.series.map((item, index) => (
              <li key={item.name}>
                <button
                  type="button"
                  className="zoomable"
                  onClick={() => openViewer({ items: [{ kicker: `Pieza ${series.n}`, title: series.name, sub: series.where, media: series.media }], index: 0, media: index })}
                  aria-label={`Ampliar: ${item.alt}`}
                >
                  <Picture name={item.name} alt={item.alt} sizes="(min-width: 900px) 25vw, 50vw" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
