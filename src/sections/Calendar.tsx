import { Fragment, useId, useState, type CSSProperties } from 'react'
import { calendar as c, chapters } from '../content'
import { SectionHead } from '../components/SectionHead'

/** Flowchart de las doce semanas, como en la planilla de medios. */
function Flowchart() {
  const [week, setWeek] = useState(1)
  const id = useId()
  const live = c.rows.filter((row) => row.weeks.includes(week))
  const month = week <= 4 ? c.months[0].name : week <= 8 ? c.months[1].name : c.months[2].name

  return (
    <div className="flow" style={{ '--w': week } as CSSProperties}>
      <div className="flow__scrub">
        <label htmlFor={`${id}-week`} className="tag">
          {c.scrubLabel}
        </label>
        <div className="flow__scrub-row">
          <strong className="flow__week">
            S{week} <span>· {c.weeks[week - 1]}</span>
          </strong>
          <input
            id={`${id}-week`}
            type="range"
            min={1}
            max={12}
            value={week}
            onChange={(event) => setWeek(Number(event.target.value))}
            aria-valuetext={`Semana ${week}, ${c.weeks[week - 1]}`}
          />
        </div>
        <p className="flow__live" aria-live="polite">
          <span className="flow__month">{month}</span> {c.activeLabel(live.length)}:{' '}
          {live.map((row) => (
            <span key={row.name} className="flow__chip">
              {row.name}
            </span>
          ))}
        </p>
      </div>
      <div className="flow__scroll" tabIndex={0} role="region" aria-label="Calendario semanal de la campaña (se desplaza en horizontal)">
        <table className="flow__table">
          <caption className="sr-only">Semanas activas de cada soporte, del 5 de abril al 27 de junio de 2027</caption>
          <colgroup>
            <col className="flow__col-name" />
            {c.weeks.map((label) => (
              <col key={label} />
            ))}
          </colgroup>
          <thead>
            <tr className="flow__months">
              <th scope="col">
                <span className="sr-only">Mes</span>
              </th>
              {c.months.map((month) => (
                <th key={month.name} scope="colgroup" colSpan={month.span}>
                  {month.name}
                </th>
              ))}
            </tr>
            <tr className="flow__weeks">
              <th scope="col">Soporte</th>
              {c.weeks.map((label, index) => (
                <th key={label} scope="col" className={index + 1 === week ? 'is-week' : ''}>
                  <button type="button" onClick={() => setWeek(index + 1)} aria-label={`Ver la semana ${index + 1}`}>
                    <span>S{index + 1}</span>
                    {label}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.rows.map((row, index) => {
              const first = index === 0 || c.rows[index - 1].group !== row.group
              return (
                <Fragment key={row.name}>
                  {first && (
                    <tr className="flow__group-row">
                      <th scope="colgroup" colSpan={c.weeks.length + 1}>
                        {row.group}
                      </th>
                    </tr>
                  )}
                  <tr className={row.weeks.includes(week) ? 'is-live' : ''}>
                    <th scope="row">{row.name}</th>
                    {c.weeks.map((label, weekIndex) => {
                      const on = row.weeks.includes(weekIndex + 1)
                      return (
                        <td key={label} className={`${on ? 'is-on' : ''}${weekIndex + 1 === week ? ' is-week' : ''}`}>
                          <span className="sr-only">{on ? 'Activo' : 'Sin actividad'}</span>
                        </td>
                      )
                    })}
                  </tr>
                </Fragment>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function Calendar() {
  return (
    <section id={c.id} className="lamina lamina--kraft calendar" aria-labelledby={`${c.id}-titulo`}>
      <div className="wrap">
        <SectionHead refs={c.refs} chapter={chapters.media} title={c.title} titleId={`${c.id}-titulo`} />
        <p className="lamina__lede">{c.text}</p>
        <Flowchart />
        <div className="roadmap">
          <p className="tag">{c.roadmapLabel}</p>
          <ol className="roadmap__list">
            {c.roadmap.map((stage) => (
              <li key={stage.name} className={stage.key ? 'is-key' : ''}>
                <span className="roadmap__when">{stage.when}</span>
                <strong>{stage.name}</strong>
                <p>{stage.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="measure">
          <p className="tag">{c.measureLabel}</p>
          <ul>
            {c.measure.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
