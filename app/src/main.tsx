import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// La PWA se actualiza sola: si un service worker nuevo toma el control,
// recargar una vez basta para servir el HTML y el bundle nuevos. No se borra
// nada: alumnos y evidencias siguen en IndexedDB y el tema en LocalStorage.
if ('serviceWorker' in navigator) {
  const yaTeniaControl = !!navigator.serviceWorker.controller
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    const ultima = Number(sessionStorage.getItem('rino.sw.recarga') ?? 0)
    if (yaTeniaControl && Date.now() - ultima > 60_000) {
      sessionStorage.setItem('rino.sw.recarga', String(Date.now()))
      location.reload()
    }
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
