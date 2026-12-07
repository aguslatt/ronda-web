import { chapters, concept as c, videos } from '../content'
import { SectionHead } from '../components/SectionHead'
import { VideoPlayer } from '../components/VideoPlayer'
import { Picture } from '../components/Picture'

/** 7.2 a 7.4: concepto, firma, reason why y tono, con el video de lanzamiento y su guion. */
export function Concept() {
  return (
    <section id={c.id} className="lamina concept" aria-labelledby={`${c.id}-titulo`}>
      <div className="wrap">
        <SectionHead refs={c.refs} chapter={chapters.creative} title={c.title} titleId={`${c.id}-titulo`} />

        <div className="concept__name">
          <p className="concept__origin">{c.origin}</p>
          <p className="concept__big">{c.name}</p>
        </div>

        <div className="concept__cols">
          <p>{c.text}</p>
          <p>{c.pieces}</p>
        </div>

        <div className="firma">
          <p className="tag">{c.signatureLabel}</p>
          <p className="firma__line">{c.signature}</p>
          <p className="firma__note">{c.signatureNote}</p>
        </div>

        <div className="reasons">
          <div className="reasons__intro">
            <p className="tag">{c.reasonLabel}</p>
            <p>{c.reasonIntro}</p>
            <Picture name="romance-tradicional" alt="" sizes="160px" className="reasons__pack" />
          </div>
          <ol className="reasons__list">
            {c.reasons.map((reason) => (
              <li key={reason.title}>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="tone">
          <div className="tone__intro">
            <p className="tag">{c.toneLabel}</p>
            <p className="tone__text">{c.tone}</p>
            <ul className="tone__donts">
              {c.donts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="note">{c.institutional}</p>
          </div>

          <article className="register">
            <h3 className="register__name">{c.registers[0].name}</h3>
            <p>{c.registers[0].text}</p>
            <div className="launch">
              <div className="launch__video">
                <p className="piece-label">
                  <strong>{c.launch.piece}</strong> {c.launch.where}
                </p>
                <VideoPlayer video={videos.lanzamiento} />
              </div>
              <div className="script" tabIndex={0} role="region" aria-label={`${c.script.label} del video de lanzamiento`}>
                <p className="tag">{c.script.label}</p>
                <p className="script__speaker">{c.script.speaker}</p>
                {c.script.lines.map((line) => (
                  <p key={line} className="script__line">
                    {line}
                  </p>
                ))}
                <p className="script__screen">{c.script.screen}</p>
              </div>
            </div>
          </article>

          <article className="register register--emocion">
            <div className="register__copy">
              <h3 className="register__name">{c.registers[1].name}</h3>
              <p>{c.registers[1].text}</p>
            </div>
            <a className="register__link" href="#testimoniales">
              <Picture name="poster-abuela-nieta" alt="" sizes="(min-width: 900px) 30vw, 90vw" />
              <span>Ver los testimoniales</span>
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
