import { tif } from '../content'

/** Referencia a los apartados del TIF que respaldan un bloque. */
export function Refs({ refs, prefix = tif.refPrefix, className = '' }: { refs: readonly string[]; prefix?: string; className?: string }) {
  if (!refs.length) return null
  return (
    <p className={`refs ${className}`}>
      {prefix} <strong>{refs.join(' · ')}</strong>
    </p>
  )
}
