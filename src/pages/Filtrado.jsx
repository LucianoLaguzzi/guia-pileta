import { filtrado } from "../data/filtrado"
import { dudasFrecuentes } from "../data/dudasFrecuentes"

export default function Filtrado() {
  return (
    <div className="max-w-3xl mx-auto space-y-16">

      {/* Header */}
      <header className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight text-gray-900">
          Filtrado y limpieza
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl">
          Guía práctica sobre la bomba, el filtrado y las tareas básicas para
          mantener el agua limpia y en circulación.
        </p>
      </header>

      {/* Bomba */}
      <Section icon="⚙️" title={filtrado.bomba.titulo} bg>
        <p>{filtrado.bomba.descripcion}</p>
        <List items={filtrado.bomba.items} />
      </Section>

      {/* Horas */}
      <Section icon="⏱️" title={filtrado.horas.titulo}>
        <p className="text-sm text-gray-600">
          {filtrado.horas.descripcion}
        </p>
        <List items={filtrado.horas.items} />
      </Section>

      {/* Skimmer */}
      <Section icon="🧺" title={filtrado.skimmer.titulo} bg>
        <p>{filtrado.skimmer.descripcion}</p>
        <List items={filtrado.skimmer.items} />
      </Section>

      {/* Cepillo */}
      <Section icon="🧹" title={filtrado.cepillo.titulo}>
        <p>{filtrado.cepillo.descripcion}</p>
        <List items={filtrado.cepillo.items} />
      </Section>

      {/* Barrefondo */}
      <Section icon="💧" title={filtrado.barrefondo.titulo} bg>
        <p>{filtrado.barrefondo.descripcion}</p>
        <List items={filtrado.barrefondo.items} />
      </Section>

      {/* Válvula */}
      <Section
        icon="⚠️"
        title={filtrado.valvula.titulo}
        warning
      >
        <p className="text-sm">
          {filtrado.valvula.descripcion}
        </p>

        <p className="text-sm font-medium">
          {filtrado.valvula.advertencia}
        </p>

        {/* Aclaración operativa: ciclo previo al barrefondo */}
        <div className="rounded-xl bg-white/60 p-4 ring-1 ring-yellow-200 space-y-3">
          <p className="text-sm font-medium text-yellow-900">
            Ciclo recomendado antes de pasar el barrefondo
          </p>

          <p className="text-sm text-yellow-900">
            Antes de conectar la manguera y aspirar el fondo, la válvula suele estar en
            <strong> Filtrado</strong>.  
            Si el filtro está sucio o notás poca presión en los picos, conviene hacer
            este ciclo previo:
          </p>

          <ol className="list-decimal pl-5 text-sm text-yellow-900 space-y-1">
            <li>
              <strong>Retrolavado:</strong> limpia la arena invirtiendo el flujo.
              Mirar el visor: se pone turbia y luego vuelve a salir clara
              (≈ 1 minuto).  
              <em> Apagar la bomba al finalizar.</em>
            </li>
            <li>
              <strong>Enjuague:</strong> limpia el cabezal y acomoda la arena.
              Hacerlo la mitad del tiempo del retrolavado.  
              <em> Apagar la bomba al finalizar.</em>
            </li>
            <li>
              <strong>Desagote + barrefondo:</strong> recién en este paso se pasa
              el barrefondo para aspirar la suciedad hacia afuera.
              <em> Apagar la bomba al finalizar.</em>
            </li>
          </ol>

          <p className="text-sm text-yellow-900">
            Al terminar, volver a colocar la válvula en <strong>Filtrado</strong>.
          </p>
        </div>

        <ul className="space-y-2 text-sm">
          {filtrado.valvula.modos.map((modo) => (
            <li key={modo.nombre}>
              <strong>{modo.nombre}:</strong> {modo.descripcion}
            </li>
          ))}
        </ul>

        <List items={filtrado.valvula.advertenciaExtra} />
      </Section>


      {/* Nivel de agua */}
      <Section icon="📏" title={filtrado.agua.titulo}>
        <p>{filtrado.agua.descripcion}</p>
        <List items={filtrado.agua.items} />
      </Section>

      {/* Dudas frecuentes */}
      <section className="rounded-2xl bg-gray-50 p-6 space-y-6 ring-1 ring-gray-200">
        <h2 className="text-2xl font-semibold text-gray-900">
          ❓ Dudas frecuentes
        </h2>

        <ul className="space-y-4 text-sm">
          {dudasFrecuentes.map((d, i) => (
            <li key={i} className="space-y-1">
              <strong className="text-gray-800">
                {d.pregunta}
              </strong>
              <p className="text-gray-600">
                {d.respuesta}
              </p>
            </li>
          ))}
        </ul>
      </section>

    </div>
  )
}

/* =====================
   Helpers UI
===================== */

function Section({ children, bg, warning, icon, title }) {
  let classes =
    "rounded-2xl p-6 space-y-4 ring-1 transition-colors"

  if (warning) {
    classes += " bg-yellow-50 ring-yellow-300 text-yellow-900"
  } else if (bg) {
    classes += " bg-gray-50 ring-gray-200"
  } else {
    classes += " ring-gray-200"
  }

  return (
    <section className={classes}>
      <div className="flex items-center gap-3">
        {icon && (
          <span className="text-xl leading-none">
            {icon}
          </span>
        )}
        <h2 className="text-xl font-semibold text-gray-900">
          {title}
        </h2>
      </div>

      {children}
    </section>
  )
}

function List({ items }) {
  return (
    <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  )
}
