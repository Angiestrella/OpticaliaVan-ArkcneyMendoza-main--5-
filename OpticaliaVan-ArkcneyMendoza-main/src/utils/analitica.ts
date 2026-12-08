// Estadísticas de visitas con Google Analytics (ver la política de datos, punto 4).
//
// - Solo se carga si la persona acepta las cookies de estadística (aviso de
//   CookiesAviso). Si las rechaza, no se descarga nada de Google.
// - Se descarga cuando la página ya terminó de cargar y el navegador está
//   libre, para no hacerla más lenta.
// - Solo cuenta en la dirección oficial: ni la vista previa ni el computador
//   de desarrollo ensucian las cifras.
// - Nunca se envían nombres, teléfonos ni lo que la persona escribe.

const ID_MEDICION = 'G-01MWZ61SC3'
const CLAVE_PERMISO = 'opticalia-cookies-estadistica'
const DOMINIO_OFICIAL = 'opticaliavym.com'

export type Permiso = 'si' | 'no' | null

type Gtag = (...args: unknown[]) => void
declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
  }
}

export function leerPermiso(): Permiso {
  try {
    const valor = localStorage.getItem(CLAVE_PERMISO)
    return valor === 'si' || valor === 'no' ? valor : null
  } catch {
    return null
  }
}

function guardarPermiso(valor: 'si' | 'no') {
  try {
    localStorage.setItem(CLAVE_PERMISO, valor)
  } catch {
    /* sin almacenamiento: se vuelve a preguntar en la próxima visita */
  }
}

const enSitioOficial = () => location.hostname === DOMINIO_OFICIAL

let cargada = false

function cargar() {
  if (cargada || !enSitioOficial()) return
  cargada = true
  window.dataLayer = window.dataLayer || []
  // gtag tiene que pasar "arguments" tal cual: así lo pide Google.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', ID_MEDICION, {
    // Sin publicidad: no se cruzan los datos con las cuentas de Google.
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })
  const insertar = () => {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${ID_MEDICION}`
    document.head.appendChild(script)
  }
  const cuandoEsteLibre = () =>
    'requestIdleCallback' in window ? window.requestIdleCallback(insertar, { timeout: 4000 }) : setTimeout(insertar, 1500)
  if (document.readyState === 'complete') cuandoEsteLibre()
  else window.addEventListener('load', cuandoEsteLibre, { once: true })
  document.addEventListener('click', alHacerClic, { capture: true, passive: true })
}

// Borra las cookies que dejó Google Analytics (_ga, _ga_XXXX) en este dominio.
function borrarCookies() {
  for (const par of document.cookie.split(';')) {
    const nombre = par.split('=')[0].trim()
    if (!nombre.startsWith('_ga')) continue
    for (const dominio of ['', `; domain=${location.hostname}`, `; domain=.${location.hostname}`]) {
      document.cookie = `${nombre}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${dominio}`
    }
  }
}

export function aceptarCookies() {
  guardarPermiso('si')
  cargar()
}

export function rechazarCookies() {
  const yaCargada = cargada
  guardarPermiso('no')
  if (yaCargada) {
    // Primero se apaga Google: si no, vuelve a escribir sus cookies al salir.
    ;(window as unknown as Record<string, boolean>)[`ga-disable-${ID_MEDICION}`] = true
    window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
  }
  borrarCookies()
  // Si ya estaba midiendo, se recarga la página para que Google deje de hacerlo.
  if (yaCargada) location.reload()
}

// Al abrir la página: si ya había aceptado, se mide desde el principio.
// Si la había rechazado, se borra cualquier cookie de Google que haya quedado.
export function iniciarAnalitica() {
  const permiso = leerPermiso()
  if (permiso === 'si') cargar()
  else if (permiso === 'no') borrarCookies()
}

// Envía un evento (ej. "test_completado"). Si no hay permiso, no hace nada.
export function evento(nombre: string, datos: Record<string, string | number> = {}) {
  if (!cargada || !window.gtag) return
  window.gtag('event', nombre, datos)
}

// --- Clics a WhatsApp ---------------------------------------------------------
// Se escuchan todos los clics de la página en un solo lugar, así no hay que
// tocar cada botón. De dónde salió el clic se sabe por la parte de la página
// en la que está; la montura, por el mensaje que arma la web.

const ORIGENES: [selector: string, origen: string][] = [
  ['.whatsapp-float', 'boton_flotante'],
  ['.cotizar', 'personaliza_tus_lentes'],
  ['.agenda', 'agenda'],
  ['.footer', 'pie_de_pagina'],
]

function alHacerClic(e: MouseEvent) {
  const enlace = (e.target as Element | null)?.closest?.('a[href*="wa.me"]') as HTMLAnchorElement | null
  if (!enlace) return
  const origen = ORIGENES.find(([selector]) => enlace.closest(selector))?.[1] ?? 'otro'
  const mensaje = new URL(enlace.href).searchParams.get('text') ?? ''
  const montura = /la montura ([^.\n]+)/.exec(mensaje)?.[1]?.trim()
  evento('clic_whatsapp', {
    origen,
    pagina: location.pathname,
    ...(montura ? { montura } : {}),
  })
}
