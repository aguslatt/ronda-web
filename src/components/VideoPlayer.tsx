import { useEffect, useRef, useState } from 'react'
import type { VideoRef } from '../content'
import manifest from '../data/images.generated.json'
import { Picture } from './Picture'

const posterUrl = (name: VideoRef['poster']) => {
  const widths = manifest[name].widths
  return `./img/${name}-${widths[Math.min(1, widths.length - 1)]}.webp`
}

interface VideoPlayerProps {
  video: VideoRef
  sizes?: string
  className?: string
  /** Si cambia, el reproductor vuelve a la portada (por ejemplo, al cambiar de testimonial). */
  resetKey?: string
  autoStart?: boolean
}

/**
 * Video de la carpeta de anexos: muestra el fotograma de portada y recién al tocar
 * «Reproducir» carga el archivo (no se descarga nada antes).
 */
export function VideoPlayer({ video, sizes = '(min-width: 1100px) 60vw, 100vw', className = '', resetKey, autoStart = false }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(autoStart)
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => setPlaying(autoStart), [resetKey, video.src, autoStart])
  useEffect(() => {
    if (playing) ref.current?.focus({ preventScroll: true })
  }, [playing])

  return (
    <div className={`vp ${className}`}>
      {playing ? (
        <video ref={ref} className="vp__video" src={video.src} poster={posterUrl(video.poster)} controls autoPlay playsInline preload="auto">
          {video.title}
        </video>
      ) : (
        <button type="button" className="vp__poster" onClick={() => setPlaying(true)}>
          <Picture name={video.poster} alt="" sizes={sizes} />
          <span className="vp__play" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
            </svg>
          </span>
          <span className="vp__meta">
            <span className="sr-only">Reproducir: </span>
            {video.title}
            <span className="vp__time">{video.duration}</span>
          </span>
        </button>
      )}
    </div>
  )
}
