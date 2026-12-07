import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Assistant } from './components/Assistant'
import { Authors } from './components/Authors'
import { Presentation } from './components/Presentation'
import { Viewer } from './components/Viewer'
import { Hero } from './sections/Hero'
import { Findings } from './sections/Findings'
import { Objectives } from './sections/Objectives'
import { Audience } from './sections/Audience'
import { Insight } from './sections/Insight'
import { Concept } from './sections/Concept'
import { Mailbox } from './sections/Mailbox'
import { KeyVisual } from './sections/KeyVisual'
import { Testimonials } from './sections/Testimonials'
import { Pieces } from './sections/Pieces'
import { Media } from './sections/Media'
import { Calendar } from './sections/Calendar'
import { Investment } from './sections/Investment'
import { Closing } from './sections/Closing'

/**
 * Brief digital de «El mate que te debo» (Figura 24 del TIF).
 * Sigue el orden del TIF: diagnóstico y brief (capítulo 6), propuesta creativa con
 * las 15 piezas (capítulo 7) y propuesta de medios con calendario y presupuesto (capítulo 8).
 */
export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Findings />
        <Objectives />
        <Audience />
        <Insight />
        <Concept />
        <Mailbox />
        <KeyVisual />
        <Testimonials />
        <Pieces />
        <Media />
        <Calendar />
        <Investment />
        <Closing />
      </main>
      <Footer />
      <Viewer />
      <Assistant />
      <Authors />
      <Presentation />
    </>
  )
}
