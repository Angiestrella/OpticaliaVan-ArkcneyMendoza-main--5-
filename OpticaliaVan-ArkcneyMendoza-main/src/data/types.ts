export interface FrameColor {
  id: string
  label: string
  // Referencia del fabricante, como está en la óptica (ej. "8356 C3").
  referencia?: string
  image: string
  photos: FramePhoto[]
}

export interface FramePhoto {
  id: string
  label: string
  image: string
  placeholder: boolean
}

export interface Frame {
  id: string
  name: string
  price: number
  // true = no se muestra en ninguna parte del sitio (ej. mientras falta su precio real).
  oculta?: boolean
  brand: string
  category: string
  genero: string
  trending: boolean
  silhouette: string
  description: string
  colors: FrameColor[]
}

export interface ColorOption {
  id: string
  label: string
  hex: string
}

// lens-options.json — sin precios: el equipo asesora y da el valor por WhatsApp.
export interface OpcionLente {
  id: string
  label: string
  descripcion: string
}

export interface TinteTerapeutico {
  id: string
  nombre: string
  color: string
  swatch: string
  uso: string
}

export interface OpcionesLente {
  materiales: OpcionLente[]
  filtros: OpcionLente[]
  tintes: TinteTerapeutico[]
}

// contact.json
export interface Contacto {
  whatsapp: string
  tiempoRespuesta: string
  // Datos legales de la empresa (pie de página, política de datos y condiciones).
  empresa: {
    razonSocial: string
    nit: string
    direccion: string
    correo: string
    telefono: string
    horario: string
    horarioCorto: string
  }
}
