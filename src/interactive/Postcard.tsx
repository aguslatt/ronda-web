import { useId, useState, type FormEvent } from 'react'
import { idea } from '../content'
import { Picture } from '../components/Picture'

const c = idea.postcard

/** Probá el buzón: la carta se escribe, se echa al buzón y sale el mini pack. */
export function Postcard() {
  const id = useId()
  const [to, setTo] = useState('')
  const [since, setSince] = useState(c.sinceOptions[0])
  const [message, setMessage] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [count, setCount] = useState(0)

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (state !== 'idle') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setState('sending')
    window.setTimeout(
      () => {
        setState('sent')
        setCount((value) => value + 1)
      },
      reduced ? 0 : 1300,
    )
  }

  const reset = () => {
    setState('idle')
    setMessage('')
    setTo('')
  }

  return (
    <div className={`postbox is-${state}`}>
      <div className="postbox__intro">
        <h3 className="subtitulo">{c.title}</h3>
        <p>{c.text}</p>
        <p className="postbox__count">{c.counter(count)}</p>
      </div>

      <div className="postbox__stage">
        <form className="postcard" onSubmit={onSubmit} aria-label={c.title}>
          <div className="postcard__stamp" aria-hidden="true">
            <Picture name="romance-medallon" alt="" sizes="64px" />
          </div>
          <p className="postcard__brand">Buzón Romance · Postal</p>
          <p className="postcard__line">
            <span>Te debo un mate,</span>
          </p>
          <label className="postcard__field" htmlFor={`${id}-to`}>
            <span className="label">{c.to}</span>
            <input
              id={`${id}-to`}
              value={to}
              onChange={(event) => setTo(event.target.value)}
              placeholder={c.toPlaceholder}
              maxLength={30}
              autoComplete="off"
              disabled={state !== 'idle'}
            />
          </label>
          <label className="postcard__field" htmlFor={`${id}-since`}>
            <span className="label">{c.since}</span>
            <select id={`${id}-since`} value={since} onChange={(event) => setSince(event.target.value)} disabled={state !== 'idle'}>
              {c.sinceOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="postcard__field" htmlFor={`${id}-msg`}>
            <span className="label">{c.message}</span>
            <textarea
              id={`${id}-msg`}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={160}
              rows={3}
              placeholder="Escribí acá…"
              disabled={state !== 'idle'}
            />
          </label>
          <div className="postcard__tones">
            <span>{c.write}</span>
            {c.tones.map((tone) => (
              <button key={tone.name} type="button" onClick={() => setMessage(tone.text)} disabled={state !== 'idle'}>
                {tone.name}
              </button>
            ))}
          </div>
          <button type="submit" className="btn btn-rojo" disabled={state !== 'idle' || !message.trim()}>
            {c.send}
          </button>
        </form>

        {state === 'sent' && (
          <div className="postcard-sent" aria-hidden="true">
            <p>Te debo un mate, {to.trim() || c.toPlaceholder.toLowerCase()}.</p>
            <span>Desde {since}.</span>
            <strong>En el buzón</strong>
          </div>
        )}

        <div className="mailbox2" aria-hidden="true">
          <div className="mailbox2__flag" />
          <div className="mailbox2__body">
            <span className="mailbox2__slot" />
            <span className="mailbox2__logo">Romance</span>
            <span className="mailbox2__label">Buzón</span>
          </div>
          <div className="mailbox2__post" />
          <div className="mailbox2__pack">
            <Picture name="romance-tradicional" alt="" sizes="90px" />
            <span>100 g</span>
          </div>
        </div>
      </div>

      <div className="postbox__done" aria-live="polite">
        {state === 'sent' && (
          <>
            <p className="postbox__sent">{c.sent}</p>
            <p>
              {c.sentText}
            </p>
            <button type="button" className="btn btn-linea btn-sm" onClick={reset}>
              {c.again}
            </button>
          </>
        )}
        <p className="postbox__privacy">{c.privacy}</p>
      </div>
    </div>
  )
}
