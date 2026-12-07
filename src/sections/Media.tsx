import { useId, useState, type KeyboardEvent } from 'react'
import { chapters, media as m } from '../content'
import { SectionHead } from '../components/SectionHead'
import { Picture } from '../components/Picture'
import { VideoPlayer } from '../components/VideoPlayer'
import { CountUp } from '../interactive/CountUp'
import { openViewer } from '../viewer/bus'

/** 8.2 a 8.4: objetivos de medios, audiencias, embudo y el racional de cada medio con su pieza. */
export function Media() {
  const [active, setActive] = useState(0)
  const id = useId()
  const channel = m.channels[active]
  const viewerItems = m.channels.map((item) => ({ kicker: m.channelsLabel, title: item.name, media: item.media }))

  const onKey = (event: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
    if (!(event.key in keys)) return
    event.preventDefault()
    const next = (active + keys[event.key] + m.channels.length) % m.channels.length
    setActive(next)
    document.getElementById(`${id}-tab-${next}`)?.focus()
  }

  return (
    <section id={m.id} className="lamina lamina--verde media" aria-labelledby={`${m.id}-titulo`}>
      <div className="wrap">
        <SectionHead refs={m.refs} chapter={chapters.media} title={m.title} titleId={`${m.id}-titulo`} />

        <div className="media__goal">
          <ul className="numbers numbers--three">
            {m.goalNumbers.map((item) => (
              <li key={item.label}>
                <strong>
                  <CountUp value={item.value} />
                </strong>
                <span className="numbers__label">{item.label}</span>
                <span className="numbers__sub">{item.sub}</span>
              </li>
            ))}
          </ul>
          <div className="media__goal-text">
            <p>{m.goal}</p>
            <p className="media__result">
              <strong>{m.result.value}</strong> {m.result.text}
            </p>
          </div>
        </div>

        <div className="systems">
          <p className="tag">{m.systemsLabel}</p>
          <ul>
            {m.systems.map((item) => (
              <li key={item.name}>
                <span className="systems__name">{item.name}</span>
                <strong>{item.value}</strong>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="channels">
          <p className="tag">{m.channelsLabel}</p>
          <div className="channels__layout">
            <div className="channels__tabs" role="tablist" aria-orientation="vertical" aria-label={m.channelsLabel} onKeyDown={onKey}>
              {m.channels.map((item, index) => (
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
                  {item.name}
                </button>
              ))}
            </div>

            <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="channel" key={channel.key}>
              <div className="channel__media">
                {channel.media.map((item, index) =>
                  item.kind === 'video' ? (
                    <VideoPlayer key={item.video.src} video={item.video} />
                  ) : (
                    <figure key={item.image.name}>
                      <button
                        type="button"
                        className="zoomable"
                        onClick={() => openViewer({ items: viewerItems, index: active, media: index })}
                        aria-label={`Ampliar: ${item.caption ?? item.image.alt}`}
                      >
                        <Picture name={item.image.name} alt={item.image.alt} sizes="(min-width: 1100px) 50vw, 100vw" />
                      </button>
                      {item.caption && <figcaption>{item.caption}</figcaption>}
                    </figure>
                  ),
                )}
              </div>
              <div className="channel__body">
                <h3 className="channel__name">{channel.name}</h3>
                <p className="tag">{m.labels.why}</p>
                <p className="channel__why">{channel.why}</p>
                <p className="tag">{m.labels.actions}</p>
                <ul className="channel__actions">
                  {channel.actions.map((action) => (
                    <li key={action}>{action}</li>
                  ))}
                </ul>
                <dl className="channel__facts">
                  <div>
                    <dt>{m.labels.value}</dt>
                    <dd>{channel.value}</dd>
                  </div>
                  <div>
                    <dt>{m.labels.budget}</dt>
                    <dd>{channel.budget}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="funnel">
          <p className="tag">{m.funnelLabel}</p>
          <ol>
            {m.funnel.map((item, index) => (
              <li key={item.stage} style={{ ['--k' as string]: index }}>
                <span className="funnel__stage">{item.stage}</span>
                <strong className="funnel__goal">{item.goal}</strong>
                <p>
                  <span className="funnel__key">Soportes</span> {item.supports}
                </p>
                <p>
                  <span className="funnel__key">KPI</span> {item.kpi}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="media__people">
          <div className="audiences">
            <p className="tag">{m.audiencesLabel}</p>
            <ul>
              {m.audiences.map((item) => (
                <li key={item.name}>
                  <strong>{item.name}</strong>
                  <span className="audiences__who">{item.who}</span>
                  <span className="audiences__size">{item.size}</span>
                  <p>{item.role}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="moments">
            <p className="tag">{m.momentsLabel}</p>
            <ul>
              {m.moments.map((item) => (
                <li key={item.name}>
                  <span className="moments__when">{item.when}</span>
                  <strong>{item.name}</strong>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="discarded">
          <p className="tag">{m.discardedLabel}</p>
          <ul>
            {m.discarded.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong> {item.reason}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
