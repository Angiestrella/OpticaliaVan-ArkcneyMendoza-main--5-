import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { aceptarCookies, leerPermiso, rechazarCookies } from '../../utils/analitica'
import './CookiesAviso.scss'

// Evento para volver a abrir el aviso (enlace "Cookies" del pie de página).
export const ABRIR_AVISO_COOKIES = 'opticalia:cookies'

// Aviso de cookies de estadística. Sale una sola vez, hasta que la persona
// elige; no tapa la página ni bloquea nada mientras tanto.
export function CookiesAviso() {
  const [visible, setVisible] = useState(() => leerPermiso() === null)

  useEffect(() => {
    const abrir = () => setVisible(true)
    window.addEventListener(ABRIR_AVISO_COOKIES, abrir)
    return () => window.removeEventListener(ABRIR_AVISO_COOKIES, abrir)
  }, [])

  if (!visible) return null

  return (
    <section className="cookies-aviso" aria-label="Aviso de cookies">
      <p>
        Queremos ser mejores. ¿Nos ayudas aceptando las cookies?{' '}
        <Link to="/politica-de-datos">Más información</Link>
      </p>
      <div className="cookies-aviso__botones">
        <button type="button" className="cookies-aviso__boton" onClick={() => { rechazarCookies(); setVisible(false) }}>
          Rechazar
        </button>
        <button
          type="button"
          className="cookies-aviso__boton cookies-aviso__boton--aceptar"
          onClick={() => { aceptarCookies(); setVisible(false) }}
        >
          Aceptar
        </button>
      </div>
    </section>
  )
}
