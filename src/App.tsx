import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Assistant } from './components/Assistant'
import { Authors } from './components/Authors'
import { Presentation } from './components/Presentation'
import { Hero } from './sections/Hero'
import { Findings } from './sections/Findings'
import { Brand } from './sections/Brand'
import { Audience } from './sections/Audience'
import { Insight } from './sections/Insight'
import { Objectives } from './sections/Objectives'
import { Concept } from './sections/Concept'
import { Idea } from './sections/Idea'
import { Pieces } from './sections/Pieces'
import { Media } from './sections/Media'
import { Calendar } from './sections/Calendar'
import { Investment } from './sections/Investment'
import { Faq } from './sections/Faq'
import { Closing } from './sections/Closing'
import { Cinta } from './components/Cinta'
import { useReveal } from './hooks/useReveal'

/**
 * Brief digital de «El mate que te debo».
 * Recorre el brief en el orden de la tesis: diagnóstico, marca, público e insight;
 * objetivos y concepto; la idea y sus piezas; medios, calendario e inversión.
 */
export default function App() {
  useReveal()

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Cinta />
        <Findings />
        <Brand />
        <Audience />
        <Insight />
        <Objectives />
        <Concept />
        <Idea />
        <Pieces />
        <Media />
        <Calendar />
        <Investment />
        <Faq />
        <Closing />
      </main>
      <Footer />
      <Assistant />
      <Authors />
      <Presentation />
    </>
  )
}
