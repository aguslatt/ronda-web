import { concept, site } from '../content'

const PHRASES = [site.campaign, ...concept.signature, 'Te debía mucho más que un mate', 'La deuda más linda de pagar']

/** Cinta de frases de la campaña, como en la landing. Decorativa. */
export function Cinta({ tone = 'rojo' }: { tone?: 'rojo' | 'oscuro' }) {
  return (
    <div className={`cinta cinta--${tone}`} aria-hidden="true">
      <div className="cinta__track">
        {[0, 1].map((copy) => PHRASES.map((phrase) => <span key={`${copy}-${phrase}`}>{phrase}</span>))}
      </div>
    </div>
  )
}
