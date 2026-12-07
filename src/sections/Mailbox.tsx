import { chapters, mailbox as m, site, videos } from '../content'
import { SectionHead } from '../components/SectionHead'
import { VideoPlayer } from '../components/VideoPlayer'
import { Picture } from '../components/Picture'
import { CountUp } from '../interactive/CountUp'
import { openViewer } from '../viewer/bus'

/** 7.5: la idea creativa, con el video de armado y el stand del supermercado. */
export function Mailbox() {
  const openFigure = (index: number) =>
    openViewer({
      items: [
        {
          kicker: m.armado.piece,
          title: videos.armado.title,
          sub: m.armado.where,
          media: [
            { kind: 'image', image: m.stand, caption: m.standCaption },
            { kind: 'image', image: m.frames, caption: m.framesCaption },
          ],
        },
      ],
      index: 0,
      media: index,
    })

  return (
    <section id={m.id} className="lamina lamina--crema mailbox" aria-labelledby={`${m.id}-titulo`}>
      <div className="wrap">
        <SectionHead refs={m.refs} chapter={chapters.creative} title={m.title} titleId={`${m.id}-titulo`} />
        <p className="lamina__lede">{m.text}</p>

        <div className="mailbox__main">
          <div className="mailbox__video">
            <p className="piece-label">
              <strong>{m.armado.piece}</strong> {videos.armado.title}. {m.armado.where}
            </p>
            <VideoPlayer video={videos.armado} />
          </div>
          <dl className="mailbox__qa">
            {m.questions.map((item) => (
              <div key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ul className="numbers">
          {m.numbers.map((item) => (
            <li key={item.value + item.sub}>
              <strong>
                <CountUp value={item.value} />
              </strong>
              <span className="numbers__label">{item.label}</span>
              <span className="numbers__sub">{item.sub}</span>
            </li>
          ))}
        </ul>

        <div className="mailbox__figures">
          <figure>
            <button type="button" className="zoomable" onClick={() => openFigure(0)} aria-label={`Ampliar: ${m.standCaption}`}>
              <Picture name={m.stand.name} alt={m.stand.alt} sizes="(min-width: 900px) 55vw, 100vw" />
            </button>
            <figcaption>{m.standCaption}</figcaption>
          </figure>
          <figure>
            <button type="button" className="zoomable" onClick={() => openFigure(1)} aria-label={`Ampliar: ${m.framesCaption}`}>
              <Picture name={m.frames.name} alt={m.frames.alt} sizes="(min-width: 900px) 40vw, 100vw" />
            </button>
            <figcaption>{m.framesCaption}</figcaption>
          </figure>
        </div>

        <div className="mailbox__foot">
          <p className="note">{m.aiNote}</p>
          <p className="mailbox__landing">
            {m.landing}{' '}
            <a href={site.landingUrl} target="_blank" rel="noopener">
              {site.landingLabel}
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
