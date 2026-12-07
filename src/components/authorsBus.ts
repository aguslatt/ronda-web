/** Abre la ficha de las autoras desde cualquier acceso (cierre, pie). */
type Listener = () => void

const listeners = new Set<Listener>()

export function openAuthors() {
  listeners.forEach((listener) => listener())
}

export function onOpenAuthors(listener: Listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
