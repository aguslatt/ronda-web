import { audience as a } from '../content'
import { SectionHead } from '../components/SectionHead'
import { Refs } from '../components/Refs'
import { CountUp } from '../interactive/CountUp'

export function Audience() {
  return (
    <section id={a.id} className="section audience" aria-labelledby={`${a.id}-titulo`}>
      <div className="wrap">
        <SectionHead number={a.number} eyebrow={a.eyebrow} title={a.title} titleId={`${a.id}-titulo`} text={a.text} />

        <ul className="figures">
          {a.figures.map((figure, index) => (
            <li key={figure.value} data-reveal data-delay={String(index)}>
              <strong>
                <CountUp value={figure.value} />
              </strong>
              <p>{figure.label}</p>
            </li>
          ))}
        </ul>

        <div className="audience__grid">
          <div className="audience__block card" data-reveal>
            <h3 className="subtitulo">{a.clustersTitle}</h3>
            <ul className="clusters">
              {a.clusters.map((cluster) => (
                <li key={cluster.range}>
                  <span className="clusters__range">{cluster.range}</span>
                  <strong>{cluster.name}</strong>
                  <span className="clusters__aim">{cluster.aim}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="audience__block card" data-reveal data-delay="1">
            <h3 className="subtitulo">{a.audiencesTitle}</h3>
            <ul className="audiences">
              {a.audiences.map((item, index) => (
                <li key={item.name} className={index === 0 ? 'is-main' : ''}>
                  <span className="audiences__who">{item.who}</span>
                  <strong>{item.name}</strong>
                  <p>{item.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="moments">
          <h3 className="subtitulo" data-reveal>
            {a.momentsTitle}
          </h3>
          <ol className="moments__list">
            {a.moments.map((moment, index) => (
              <li key={moment.name} data-reveal data-delay={String(index)}>
                <span className="label">{moment.when}</span>
                <strong>{moment.name}</strong>
                <p>{moment.text}</p>
                <p className="moments__media">{moment.media}</p>
              </li>
            ))}
          </ol>
        </div>
        <Refs refs={a.refs} />
      </div>
    </section>
  )
}
