import { contacto } from '../../data'
import { buildWhatsappUrl } from '../../utils/whatsapp'

// Recuadro con los datos legales de la empresa. Lo usan la política de datos
// y las condiciones de compra (la ley pide identificar quién vende y quién
// es responsable de los datos).
export function DatosEmpresa() {
  const { empresa } = contacto
  return (
    <dl className="legal__empresa">
      <div><dt>Razón social</dt><dd>{empresa.razonSocial}</dd></div>
      <div><dt>NIT</dt><dd>{empresa.nit}</dd></div>
      <div><dt>Dirección</dt><dd>{empresa.direccion}</dd></div>
      <div><dt>Correo</dt><dd><a href={`mailto:${empresa.correo}`}>{empresa.correo}</a></dd></div>
      <div>
        <dt>WhatsApp</dt>
        <dd>
          <a href={buildWhatsappUrl(contacto.whatsapp, 'Hola, tengo una consulta.')} target="_blank" rel="noopener noreferrer">
            {empresa.telefono}
          </a>
        </dd>
      </div>
      <div><dt>Horario</dt><dd>{empresa.horario}</dd></div>
    </dl>
  )
}
