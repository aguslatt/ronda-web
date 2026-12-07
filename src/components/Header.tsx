import { useEffect, useRef, useState } from 'react'
import { assistant, nav, presentation, site } from '../content'
import { openAssistant } from '../assistant/bus'
import { openPresentation } from '../presentation/bus'
import { useActiveSection } from '../hooks/useActiveSection'
import { Picture } from './Picture'
import './Header.css'

const SECTION_IDS = nav.flatMap((item) => item.sections)

/** Encabezado fijo: logo, menú por bloques del brief, progreso de lectura y accesos. */
export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const progressRef = useRef<HTMLSpanElement>(null)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0
      progressRef.current?.style.setProperty('--p', String(ratio))
      setScrolled(window.scrollY > 24)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="site-header__bar">
        <a className="site-header__brand" href="#inicio" aria-label={`${site.brand} · ${site.label}: volver al inicio`} onClick={() => setOpen(false)}>
          <Picture name={site.logo.name} alt="" sizes="110px" priority />
          <span className="site-header__tag">{site.label}</span>
        </a>

        <nav id="menu" className="site-header__nav" aria-label="Secciones del brief">
          <ul>
            {nav.map((item) => {
              const current = active !== null && item.sections.includes(active)
              return (
                <li key={item.href}>
                  <a href={item.href} aria-current={current ? 'location' : undefined} onClick={() => setOpen(false)}>
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="site-header__actions">
          <button type="button" className="site-header__present" onClick={() => openPresentation()} aria-label={presentation.label}>
            <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
              <rect x="2.5" y="3.5" width="15" height="10" rx="1.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M10 13.5v3M6.5 16.5h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span className="site-header__present-label">Presentar</span>
          </button>
          <button type="button" className="btn btn-rojo btn-sm site-header__ask" onClick={() => openAssistant()}>
            {assistant.launcher}
          </button>
          <button
            type="button"
            className="site-header__toggle"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Cerrar el menú' : 'Abrir el menú'}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <span ref={progressRef} className="site-header__progress" aria-hidden="true" />
    </header>
  )
}
