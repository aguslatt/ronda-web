import type { PieceMedia } from '../content'

/** Una entrada del visor: una pieza (o un medio) con uno o más archivos. */
export interface ViewerItem {
  kicker: string
  title: string
  sub?: string
  media: PieceMedia[]
}

export interface ViewerRequest {
  items: ViewerItem[]
  index: number
  media?: number
}

type Listener = (request: ViewerRequest) => void
const listeners = new Set<Listener>()

/** Abre el visor de piezas desde cualquier sección. */
export function openViewer(request: ViewerRequest) {
  listeners.forEach((listener) => listener(request))
}

export function onOpenViewer(listener: Listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
