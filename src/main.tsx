import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { loadFonts } from './fonts'
import './styles/global.css'
import './styles/widgets.css'
import './styles/brief.css'
import './styles/fields.css'

/*
 * La entrada espera a que Montserrat esté cargada, para que los titulares no se
 * revelen con la fuente de respaldo. Como máximo se espera 1,2 s.
 */
const root = document.documentElement
root.classList.add('fonts-pending')
Promise.race([loadFonts(), new Promise((resolve) => setTimeout(resolve, 1200))]).finally(() => root.classList.remove('fonts-pending'))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
