import { Link } from 'react-router-dom'
import { contacto } from '../../data'
import { DatosEmpresa } from './DatosEmpresa'
import './Legal.scss'

// Política de tratamiento de datos personales (Ley 1581 de 2012 y Decreto 1377
// de 2013, hoy en el Decreto 1074 de 2015). Si cambia algo, actualizar la fecha.
const VIGENCIA_POLITICA = '8 de diciembre de 2026'

export function PoliticaDatos() {
  const { empresa } = contacto
  return (
    <article className="legal" aria-labelledby="legal-titulo">
      <header className="legal__header">
        <p className="legal__eyebrow">Opticalia Van-Arcken &amp; Mendoza</p>
        <h1 id="legal-titulo">Política de tratamiento de datos personales</h1>
        <p className="legal__fecha">Vigente desde el {VIGENCIA_POLITICA}</p>
        <p className="legal__intro">
          Cuidamos tu información como cuidamos tu salud visual. Aquí te contamos qué datos recibimos,
          para qué los usamos y cómo puedes consultarlos, corregirlos o pedir que los borremos, según la
          Ley 1581 de 2012 y el Decreto 1377 de 2013.
        </p>
      </header>

      <section>
        <h2>1. Quién es responsable de tus datos</h2>
        <p>
          Opticalia Van-Arcken &amp; Mendoza es un establecimiento franquiciado de Opticalia. La
          responsable de tus datos es esta empresa:
        </p>
        <DatosEmpresa />
      </section>

      <section>
        <h2>2. Qué datos recibimos</h2>
        <ul>
          <li>
            <strong>Cuando nos escribes o solicitas una cita desde esta página:</strong> tu nombre, tu
            número de WhatsApp, lo que necesitas, la fecha y el horario que prefieres y lo que quieras
            contarnos.
          </li>
          <li>
            <strong>Cuando pides asesoría para tus lentes:</strong> la montura que te interesa, las
            opciones que marcaste y, si decides enviarla, la foto de tu fórmula.
          </li>
          <li>
            <strong>Cuando compras o te atendemos en la óptica:</strong> los datos para tu factura, la
            entrega a domicilio y la garantía, y los de tu examen visual.
          </li>
        </ul>
        <p>
          <strong>Datos de salud.</strong> Tu fórmula, los resultados de tu examen y lo que nos cuentes
          sobre tu salud son datos sensibles. No estás obligado a dárnoslos: los usamos solo para
          asesorarte y atenderte, nunca para publicidad.
        </p>
      </section>

      <section>
        <h2>3. Lo que esta página no guarda</h2>
        <ul>
          <li>No necesitas crear una cuenta ni dejar tus datos para usarla.</li>
          <li>
            El formulario de citas y las opciones de lentes solo preparan un mensaje. Tú decides si lo
            envías por WhatsApp; la página no guarda lo que escribes.
          </li>
          <li>
            La cámara de la prueba virtual y la foto para identificar tu tipo de rostro se procesan en
            tu propio dispositivo. No nos llegan ni se guardan.
          </li>
          <li>
            No usamos cookies de publicidad. La página recuerda en tu navegador las respuestas del test
            “¿Qué gafas van contigo?”, para mostrarte tu resultado si vuelves, y tu decisión sobre las
            cookies de estadística. Puedes borrarlas desde la configuración de tu navegador.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Cookies de estadística</h2>
        <p>
          Si las aceptas en el aviso de cookies, usamos <strong>Google Analytics</strong> para saber, en
          general, cuántas personas visitan la página, de dónde llegan, qué páginas y monturas ven,
          cuántas usan el test y la prueba virtual y cuántas tocan los botones de WhatsApp. Esto nos
          ayuda a mejorar la página.
        </p>
        <p>
          Google recibe datos técnicos, como tu dirección IP, tu ciudad aproximada, tu dispositivo y tu
          navegador, y puede procesarlos en servidores fuera de Colombia.{' '}
          <strong>No recibe tu nombre, tu número ni lo que escribes</strong> en los formularios, y no
          usamos estos datos para publicidad. Guardamos las estadísticas hasta 14 meses.
        </p>
        <p>
          Si las rechazas, no cargamos Google Analytics. Puedes cambiar tu decisión cuando quieras desde
          el enlace <strong>“Cookies”</strong> al pie de la página.
        </p>
      </section>

      <section>
        <h2>5. Para qué usamos tus datos</h2>
        <ul>
          <li>Responder tus preguntas y asesorarte.</li>
          <li>Agendar y confirmar tus citas.</li>
          <li>Preparar tus gafas, entregarlas y atender garantías y cambios.</li>
          <li>Facturar y cumplir nuestras obligaciones legales, contables y de salud.</li>
          <li>Avisarte cuando tus gafas estén listas o recordarte un control relacionado con tu atención.</li>
        </ul>
        <p>
          <strong>Promociones.</strong> Solo te enviamos novedades y promociones si nos das un permiso
          aparte, y puedes pedirnos que dejemos de hacerlo en cualquier momento.
        </p>
      </section>

      <section>
        <h2>6. Con quién compartimos tus datos</h2>
        <p>Nunca vendemos tus datos. Solo los compartimos cuando hace falta para atenderte:</p>
        <ul>
          <li>Con el laboratorio óptico que fabrica tus lentes, que recibe tu fórmula.</li>
          <li>Con quien lleva tu domicilio, que recibe tu nombre, tu dirección y tu teléfono.</li>
          <li>Con Addi, si eliges pagar con ese medio. En ese caso también aplica la política de Addi.</li>
          <li>Con las autoridades, cuando la ley nos obligue.</li>
        </ul>
        <p>
          Para funcionar usamos WhatsApp (de Meta) para conversar contigo y Google Firebase para alojar
          esta página. Al visitarla, esos servicios, y los que cargan los tipos de letra y la herramienta
          de detección de rostro (Google y jsDelivr), reciben datos técnicos como tu dirección IP, como
          pasa con cualquier página web. También usamos Google Analytics, solo si aceptas las cookies
          de estadística (ver el punto 4).
        </p>
      </section>

      <section>
        <h2>7. Cuánto tiempo guardamos tus datos</h2>
        <ul>
          <li>Solicitudes que no terminan en una atención o una compra: hasta 12 meses desde el último contacto.</li>
          <li>Compras, facturas y garantías: el tiempo que exigen las normas contables y comerciales.</li>
          <li>Historia clínica y exámenes visuales: el tiempo que exigen las normas de salud.</li>
        </ul>
        <p>Si nos pides borrar tus datos, lo hacemos, salvo que una ley nos obligue a conservarlos.</p>
      </section>

      <section>
        <h2>8. Tus derechos</h2>
        <ul>
          <li>Conocer, actualizar y corregir tus datos.</li>
          <li>Pedir prueba de la autorización que nos diste.</li>
          <li>Saber para qué hemos usado tus datos.</li>
          <li>Retirar tu autorización y pedir que borremos tus datos, cuando no exista un deber legal de conservarlos.</li>
          <li>Consultar tus datos gratis.</li>
          <li>Presentar quejas ante la Superintendencia de Industria y Comercio, después de hacer tu solicitud con nosotros.</li>
        </ul>
      </section>

      <section>
        <h2>9. Cómo hacer una consulta o un reclamo</h2>
        <p>
          Escríbenos a <a href={`mailto:${empresa.correo}`}>{empresa.correo}</a>, por WhatsApp
          al {empresa.telefono} o visítanos en la óptica. Cuéntanos tu nombre, tu número de contacto y
          qué necesitas. Si es un reclamo, agrega la descripción de los hechos y los documentos que
          quieras hacer valer.
        </p>
        <ul>
          <li>
            <strong>Consultas:</strong> te respondemos en máximo 10 días hábiles. Si necesitamos más
            tiempo, te avisamos y te respondemos en máximo 5 días hábiles más.
          </li>
          <li>
            <strong>Reclamos</strong> (corregir, actualizar o borrar datos, o retirar tu autorización):
            te respondemos en máximo 15 días hábiles. Si necesitamos más tiempo, te avisamos y te
            respondemos en máximo 8 días hábiles más. Si falta información, te la pedimos en los 5 días
            siguientes; si no la recibimos en 2 meses, entendemos que desististe del reclamo.
          </li>
        </ul>
      </section>

      <section>
        <h2>10. Niñas, niños y adolescentes</h2>
        <p>
          Si eres menor de edad, pídele a tu mamá, tu papá o tu representante legal que nos escriba o
          que te acompañe. Tratamos los datos de menores solo con su autorización y siempre pensando en
          su bienestar.
        </p>
      </section>

      <section>
        <h2>11. Tu autorización</h2>
        <p>
          Al escribirnos, solicitar una cita desde esta página o darnos tus datos en la óptica, nos
          autorizas a usarlos como explica esta política. Puedes retirar esa autorización cuando
          quieras, por los canales del punto 9.
        </p>
      </section>

      <section>
        <h2>12. Vigencia y cambios</h2>
        <p>
          Esta política rige desde el {VIGENCIA_POLITICA}. Nuestras bases de datos se mantienen
          mientras la empresa esté en funcionamiento y por los plazos del punto 7. Si cambiamos algo
          importante, lo publicamos en esta página con la nueva fecha.
        </p>
        <p>
          Consulta también nuestras <Link to="/condiciones-de-compra">condiciones de compra y garantía</Link>.
        </p>
      </section>
    </article>
  )
}
