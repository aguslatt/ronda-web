import { thesis } from '../content'

/** Referencia a los apartados de la tesis que respaldan un bloque. */
export function Refs({ refs, prefix = thesis.refPrefix, className = '' }: { refs: readonly string[]; prefix?: string; className?: string }) {
  if (!refs.length) return null
  return (
    <p className={`refs ${className}`}>
      {prefix} <strong>{refs.join(' · ')}</strong>
    </p>
  )
}
