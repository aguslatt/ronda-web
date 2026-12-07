import { allPieces, chapters, mailbox, pieces as p, type Piece } from '../content'
import { SectionHead } from '../components/SectionHead'
import { Picture } from '../components/Picture'
import { openViewer } from '../viewer/bus'

const items = allPieces.map((piece) => ({ kicker: `Pieza ${piece.n}`, title: piece.name, sub: piece.where, media: piece.media }))

function cover(piece: Piece) {
  const first = piece.media[0]
  return first.kind === 'video' ? { name: first.video.poster, video: true, count: piece.media.length } : { name: first.image.name, video: false, count: piece.media.length }
}

/** 7.7: las 15 piezas de la carpeta de anexos, cada una abre en el visor. */
export function Pieces() {
  return (
    <section id={p.id} className="lamina lamina--crema pieces" aria-labelledby={`${p.id}-titulo`}>
      <div className="wrap">
        <SectionHead refs={p.refs} chapter={chapters.creative} title={p.title} titleId={`${p.id}-titulo`} />
        <p className="lamina__lede">{p.text}</p>

        {p.groups.map((group) => (
          <div key={group.name} className="pieces__group">
            <h3 className="pieces__group-name">{group.name}</h3>
            <ul className="pieces__grid">
              {group.items.map((piece) => {
                const index = allPieces.indexOf(piece)
                const c = cover(piece)
                return (
                  <li key={piece.n} className={`tile${['1', '7 a 10', '11'].includes(piece.n) ? ' tile--wide' : ''}`}>
                    <button type="button" className="tile__button" onClick={() => openViewer({ items, index })}>
                      <span className="tile__media">
                        <Picture name={c.name} alt="" sizes="(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw" />
                        {c.video && <span className="tile__play" aria-hidden="true" />}
                        {c.count > 1 && <span className="tile__count">{c.count} archivos</span>}
                      </span>
                      <span className="tile__n">Pieza {piece.n}</span>
                      <span className="tile__name">{piece.name}</span>
                      <span className="tile__where">{piece.where}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
        <p className="note">{mailbox.aiNote}</p>
      </div>
    </section>
  )
}
