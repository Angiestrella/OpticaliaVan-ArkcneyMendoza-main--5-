import { Link } from 'react-router-dom'
import { contacto } from '../../data'
import { DatosEmpresa } from './DatosEmpresa'
import './Legal.scss'

// Condiciones de compra y garantía (Ley 1480 de 2011, Estatuto del Consumidor).
// Si cambia algo, actualizar la fecha.
const VIGENCIA_CONDICIONES = '30 de noviembre de 2026'

export function Condiciones() {
  const { empresa } = contacto
  return (
    <article className="legal" aria-labelledby="legal-titulo">
      <header className="legal__header">
        <p className="legal__eyebrow">Opticalia Van-Arcken &amp; Mendoza</p>
        <h1 id="legal-titulo">Condiciones de compra y garantía</h1>
        <p className="legal__fecha">Vigentes desde el {VIGENCIA_CONDICIONES}</p>
        <p className="legal__intro">
          Queremos que compres con tranquilidad. Aquí está, en claro, cómo funcionan los precios, los
          pagos, los domicilios, la garantía y los cambios.
        </p>
      </header>

      <section>
        <h2>1. Quién te vende</h2>
        <DatosEmpresa />
      </section>

      <section>
        <h2>2. Precios</h2>
        <ul>
          <li>
            Los precios de esta página están en pesos colombianos y son <strong>solo de la montura</strong>,
            sin lentes.
          </li>
          <li>
            Los lentes dependen de tu fórmula y de las opciones que elijas. Nuestro equipo te da el valor
            por WhatsApp o en la óptica antes de que compres.
          </li>
          <li>
            Los precios y la disponibilidad pueden cambiar. Vale el precio que te confirmamos al momento
            de comprar.
          </li>
          <li>
            Las fotos y la prueba virtual son una referencia: el color y el tamaño pueden verse distintos
            según tu pantalla o tu cámara.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Citas y asesoría</h2>
        <ul>
          <li>
            La solicitud que haces desde la página no es una cita confirmada. Tu cita queda confirmada
            cuando te respondemos por WhatsApp.
          </li>
          <li>
            El test de estilo, la identificación del tipo de rostro y la prueba virtual son guías para
            elegir. No reemplazan el examen visual ni la recomendación de nuestros optómetras.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Medios de pago</h2>
        <p>
          Recibimos todos los medios de pago, incluido Addi (pago a cuotas, sujeto a la aprobación de
          Addi). Si tienes dudas sobre alguno, pregúntanos.
        </p>
      </section>

      <section>
        <h2>5. Domicilios</h2>
        <p>
          Enviamos tus gafas a cualquier ciudad o municipio de Colombia. El valor depende del lugar y
          del sector, y te lo decimos antes de confirmar tu pedido. También puedes recogerlas en la
          óptica.
        </p>
      </section>

      <section>
        <h2>6. Garantía</h2>
        <p>
          Todos nuestros productos tienen garantía. Si algo falla, escríbenos o visítanos: revisamos tu
          caso en la óptica y, según lo que encontremos, reparamos el producto, lo cambiamos o te
          devolvemos el dinero, como indica la Ley 1480 de 2011 (Estatuto del Consumidor).
        </p>
        <p>
          La garantía no cubre daños por golpes, caídas, mal uso o arreglos hechos fuera de la óptica.
          Guarda tu factura: la necesitamos para atender tu caso.
        </p>
      </section>

      <section>
        <h2>7. Cambios</h2>
        <p>
          Sí hacemos cambios. Escríbenos o visítanos y revisamos tu caso antes de hacerlo.
        </p>
      </section>

      <section>
        <h2>8. Derecho de retracto en compras a distancia</h2>
        <p>
          Si compras sin venir a la óptica (por ejemplo, por WhatsApp con entrega a domicilio), tienes 5
          días hábiles desde que recibes el producto para arrepentirte de la compra. Devuélvelo sin usar,
          en el mismo estado y con sus accesorios; el envío de la devolución corre por tu cuenta y te
          devolvemos el dinero en máximo 30 días calendario.
        </p>
        <p>
          El retracto no aplica a los lentes formulados ni a las gafas armadas con tu fórmula, porque se
          fabrican a la medida de tus especificaciones.
        </p>
      </section>

      <section>
        <h2>9. Peticiones, quejas y reclamos</h2>
        <p>
          Escríbenos a <a href={`mailto:${empresa.correo}`}>{empresa.correo}</a>, por WhatsApp
          al {empresa.telefono} o visítanos en la óptica. Te respondemos en máximo 15 días hábiles. Si no
          quedas conforme, puedes acudir a la Superintendencia de Industria y Comercio.
        </p>
        <p>
          Para saber cómo cuidamos tus datos, lee nuestra{' '}
          <Link to="/politica-de-datos">política de tratamiento de datos</Link>.
        </p>
      </section>
    </article>
  )
}
