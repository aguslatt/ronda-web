import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { media as m } from '../content'
import { SectionHead } from '../components/SectionHead'
import { Disclosure } from '../components/Disclosure'
import { Picture } from '../components/Picture'
import { Refs } from '../components/Refs'
import { Week } from '../interactive/Week'

function Funnel() {
  return (
    <div className="funnel">
      <h3 className="subtitulo" data-reveal>
        {m.funnelTitle}
      </h3>
      <ol className="funnel__list">
        {m.funnel.map((step, index) => (
          <li key={step.stage} className="funnel__step" style={{ '--i': index } as CSSProperties} data-reveal data-delay={String(index)}>
            <span className="funnel__stage">{step.stage}</span>
            <div className="funnel__body">
              <strong>{step.goal}</strong>
              <p>
                <span className="label">Soportes</span> {step.supports}
              </p>
              <p>
                <span className="label">KPI</span> {step.kpi}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Channels() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const base = useId()
  const channel = m.channels[active]

  const onKey = (event: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
    let next = active
    if (event.key in keys) next = (active + keys[event.key] + m.channels.length) % m.channels.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = m.channels.length - 1
    else return
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="channels">
      <div className="channels__head" data-reveal>
        <h3 className="subtitulo">{m.channelsTitle}</h3>
        <p>{m.channelsIntro}</p>
      </div>
      <div className="channels__grid">
        <div className="channels__tabs" role="tablist" aria-orientation="vertical" aria-label={m.channelsTitle} onKeyDown={onKey}>
          {m.channels.map((item, index) => (
            <button
              key={item.key}
              ref={(element) => {
                tabs.current[index] = element
              }}
              id={`${base}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-controls={`${base}-panel`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
            >
              <strong>{item.name}</strong>
              <span>{item.role}</span>
            </button>
          ))}
        </div>
        <article id={`${base}-panel`} className="channel card" role="tabpanel" aria-labelledby={`${base}-tab-${active}`} key={channel.key}>
          <header className="channel__head">
            <span className="label">{channel.role}</span>
            <h4 className="channel__name">{channel.name}</h4>
            <p className="channel__lead">{channel.lead}</p>
            {channel.key === 'streaming' && <Picture name="medio-luzu-tv" alt="Luzu TV" sizes="140px" className="channel__logo" />}
          </header>
          <div className="channel__block">
            <p className="label">{m.labels.actions}</p>
            <ul className="bullets">
              {channel.actions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </div>
          <div className="channel__block">
            <p className="label">{m.labels.why}</p>
            <p>{channel.why}</p>
          </div>
          <dl className="channel__meta">
            <div>
              <dt className="label">{m.labels.value}</dt>
              <dd>{channel.value}</dd>
            </div>
            <div>
              <dt className="label">{m.labels.budget}</dt>
              <dd>{channel.budget}</dd>
            </div>
          </dl>
          <Refs refs={channel.refs} />
        </article>
      </div>
    </div>
  )
}

export function Media() {
  return (
    <section id={m.id} className="section section--papel media" aria-labelledby={`${m.id}-titulo`}>
      <div className="wrap">
        <SectionHead number={m.number} eyebrow={m.eyebrow} title={m.title} titleId={`${m.id}-titulo`} text={m.text} />
        <Funnel />
        <Week />
        <Channels />
        <Disclosure summary={m.discardedTitle}>
          <ul className="discarded">
            {m.discarded.map((item) => (
              <li key={item.name}>
                <strong>{item.name}.</strong> {item.reason}
              </li>
            ))}
          </ul>
        </Disclosure>
        <Refs refs={m.refs} />
      </div>
    </section>
  )
}
