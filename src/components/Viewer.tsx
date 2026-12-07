import { useCallback, useEffect, useRef, useState } from 'react'
import { onOpenViewer, type ViewerItem } from '../viewer/bus'
import { Picture } from './Picture'
import { VideoPlayer } from './VideoPlayer'

/**
 * Visor de piezas: muestra cada pieza de la carpeta de anexos a pantalla completa.
 * Las láminas se pueden ampliar con un toque; los videos se reproducen ahí mismo.
 * Flechas: pieza anterior y siguiente. Escape: cerrar.
 */
export function Viewer() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [items, setItems] = useState<ViewerItem[]>([])
  const [index, setIndex] = useState(0)
  const [mediaIndex, setMediaIndex] = useState(0)
  const [zoom, setZoom] = useState(false)

  useEffect(
    () =>
      onOpenViewer((request) => {
        setItems(request.items)
        setIndex(request.index)
        setMediaIndex(request.media ?? 0)
        setZoom(false)
        dialog.current?.showModal()
        document.documentElement.classList.add('is-locked')
      }),
    [],
  )

  const close = useCallback(() => dialog.current?.close(), [])
  const go = useCallback(
    (step: number) => {
      if (items.length < 2) return
      setIndex((value) => (value + step + items.length) % items.length)
      setMediaIndex(0)
      setZoom(false)
    },
    [items.length],
  )

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    const onClose = () => {
      document.documentElement.classList.remove('is-locked')
      setZoom(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (!element.open) return
      const target = event.target as HTMLElement
      if (target.tagName === 'VIDEO' || target.tagName === 'INPUT') return
      if (event.key === 'ArrowRight') go(1)
      else if (event.key === 'ArrowLeft') go(-1)
      else return
      event.preventDefault()
    }
    element.addEventListener('close', onClose)
    document.addEventListener('keydown', onKey)
    return () => {
      element.removeEventListener('close', onClose)
      document.removeEventListener('keydown', onKey)
    }
  }, [go])

  const item = items[index]
  const media = item?.media[mediaIndex]

  return (
    <dialog
      ref={dialog}
      className="viewer"
      aria-labelledby="viewer-title"
      onClick={(event) => {
        if (event.target === dialog.current) close()
      }}
    >
      {item && media && (
        <div className="viewer__frame">
          <header className="viewer__bar">
            <p className="viewer__kicker">{item.kicker}</p>
            <h2 id="viewer-title" className="viewer__title">
              {item.title}
            </h2>
            {item.sub && <p className="viewer__sub">{item.sub}</p>}
            <button type="button" className="viewer__close" onClick={close} aria-label="Cerrar el visor">
              <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </header>

          <div className={`viewer__stage${zoom ? ' is-zoomed' : ''}`} key={`${index}-${mediaIndex}`}>
            {media.kind === 'video' ? (
              <VideoPlayer video={media.video} sizes="90vw" autoStart className="viewer__video" />
            ) : (
              <button
                type="button"
                className="viewer__image"
                onClick={() => setZoom((value) => !value)}
                aria-label={zoom ? 'Achicar la imagen' : 'Ampliar la imagen'}
              >
                <Picture name={media.image.name} alt={media.image.alt} sizes={zoom ? '2400px' : '92vw'} priority />
              </button>
            )}
          </div>

          <footer className="viewer__foot">
            {media.kind === 'image' && media.caption && <p className="viewer__caption">{media.caption}</p>}
            {item.media.length > 1 && (
              <div className="viewer__thumbs" role="group" aria-label="Archivos de la pieza">
                {item.media.map((entry, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-current={i === mediaIndex ? 'true' : undefined}
                    aria-label={`Archivo ${i + 1} de ${item.media.length}`}
                    onClick={() => {
                      setMediaIndex(i)
                      setZoom(false)
                    }}
                  >
                    <Picture name={entry.kind === 'video' ? entry.video.poster : entry.image.name} alt="" sizes="120px" />
                    {entry.kind === 'video' && <span className="viewer__thumb-play" aria-hidden="true" />}
                  </button>
                ))}
              </div>
            )}
            {items.length > 1 && (
              <div className="viewer__nav">
                <button type="button" onClick={() => go(-1)}>
                  Anterior
                </button>
                <span>
                  {index + 1} / {items.length}
                </span>
                <button type="button" onClick={() => go(1)}>
                  Siguiente
                </button>
              </div>
            )}
          </footer>
        </div>
      )}
    </dialog>
  )
}
