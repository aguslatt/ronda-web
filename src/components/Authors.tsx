import { useEffect, useRef, useState } from 'react'
import { authors as a, contact } from '../content'
import { Picture } from './Picture'
import { onOpenAuthors } from './authorsBus'

/** Ficha de las autoras: diálogo modal nativo, se cierra con Escape o tocando fuera. */
export function Authors() {
  const ref = useRef<HTMLDialogElement>(null)
  const [opener, setOpener] = useState<Element | null>(null)

  useEffect(
    () =>
      onOpenAuthors(() => {
        setOpener(document.activeElement)
        ref.current?.showModal()
        document.documentElement.classList.add('is-locked')
      }),
    [],
  )

  const close = () => ref.current?.close()

  return (
    <dialog
      ref={ref}
      className="authors"
      aria-labelledby="autoras-titulo"
      onClose={() => {
        document.documentElement.classList.remove('is-locked')
        if (opener instanceof HTMLElement) opener.focus()
      }}
      onClick={(event) => {
        if (event.target === ref.current) close()
      }}
    >
      <div className="authors__body">
        <button type="button" className="authors__close" onClick={close} aria-label={a.close}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
        <div className="authors__image">
          <Picture name={a.image.name} alt={a.image.alt} sizes="(max-width: 600px) 80vw, 280px" />
        </div>
        <div className="authors__copy">
          <h2 id="autoras-titulo" className="titulo authors__title">
            {a.title}
          </h2>
          <p className="authors__intro">{a.intro}</p>
          <ul>
            {a.people.map((person) => (
              <li key={person.name}>
                <strong>{person.name}</strong>
                <span>{person.role}</span>
              </li>
            ))}
          </ul>
          <p className="authors__contact">
            {a.contactLabel} <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </div>
      </div>
    </dialog>
  )
}
