import PhBar from "../components/ph/PhBar"

export default function Ph() {
  return (
    <div className="max-w-3xl space-y-14">

      {/* Header */}
      <header className="rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-500 p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold">
          pH del agua
        </h1>

        <p className="text-emerald-50 text-lg">
          El pH es uno de los valores más importantes para mantener el agua clara,
          segura y con el cloro funcionando correctamente.
        </p>
      </header>

      {/* Qué es el pH */}
      <section className="rounded-3xl bg-white p-8 shadow-md ring-1 ring-gray-200 space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">
          ¿Qué es el pH?
        </h2>

        <p className="text-sm text-gray-700">
          El pH indica qué tan ácida o alcalina está el agua. Se mide en una escala
          que va de 0 a 14.
        </p>

        <p className="text-sm text-gray-700">
          En una pileta, mantener el pH dentro del rango correcto es clave para:
        </p>

        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
          <li>Evitar irritación en ojos y piel</li>
          <li>Que el cloro desinfecte correctamente</li>
          <li>Evitar agua turbia o con sarro</li>
        </ul>
      </section>

      {/* Barra visual */}
      <section className="rounded-3xl bg-white p-8 shadow-md ring-1 ring-gray-200 space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">
          Referencia visual del pH
        </h2>

        <PhBar />
      </section>

      {/* Orden productos */}
      <section className="rounded-3xl bg-blue-50 p-8 shadow-sm ring-1 ring-blue-200 space-y-4">
        <h2 className="text-xl font-semibold text-blue-900">
          🧪 Orden correcto de los productos
        </h2>

        <ol className="list-decimal pl-5 text-sm text-blue-900 space-y-2">
          <li>
            Ajustar el pH usando <strong>pH+</strong> o <strong>pH-</strong> según corresponda.
          </li>
          <li>
            Encender el filtrado y <strong>esperar entre 2 y 4 horas</strong>.
          </li>
          <li>
            Volver a medir el pH y repetir la corrección si es necesario.
          </li>
          <li>
            Recién cuando el pH esté entre <strong>7,2 y 7,6</strong>, agregar cloro o realizar un shock.
          </li>
        </ol>

        <p className="text-sm text-blue-800">
          ⚠️ No corregir todo de una sola vez. Ajustar de a poco evita pasarse y desestabilizar el agua.
        </p>
      </section>


      {/* Por qué a veces el pH no baja (agua local alta en ph) */}
      <section className="rounded-3xl bg-amber-50 p-8 ring-1 ring-amber-200 space-y-4">
        <h2 className="text-xl font-semibold text-amber-900">
          ¿Por qué a veces el pH cuesta bajar?
        </h2>

        <p className="text-sm text-amber-900">
          En algunas situaciones, el pH puede parecer que no baja aunque se agregue pH-.
          Esto suele pasar cuando se <strong>desagota agua seguido</strong> para sacar
          suciedad del fondo.
        </p>

        <p className="text-sm text-amber-900">
          Al desagotar, se elimina parte del agua que ya estaba corregida.  
          Luego, al reponer con agua nueva (que muchas veces ya viene con pH alto),
          el valor puede volver a subir.
        </p>

        <p className="text-sm text-amber-800">
          👉 Esto puede generar un “loop”: corregís, desagotás, cargás agua nueva
          y el pH vuelve a quedar alto.
        </p>
      </section>


      {/* Cómo evitar el loop del pH */}
      <section className="rounded-3xl bg-emerald-50 p-8 ring-1 ring-emerald-200 space-y-4">
        <h2 className="text-xl font-semibold text-emerald-900">
          Cómo evitar ese ciclo
        </h2>

        <ol className="list-decimal pl-5 text-sm text-emerald-900 space-y-2">
          <li>Corregir el pH primero.</li>
          <li>Filtrar entre <strong>2 y 4 horas</strong>.</li>
          <li>Recién después usar clarificador o dejar decantar.</li>
          <li>Desagotar una sola vez, al final.</li>
        </ol>

        <p className="text-sm text-emerald-800">
          💡 Si el nivel está alto por lluvia, es un buen momento para desagotar sin
          tener que reponer demasiada agua.
        </p>
      </section>



      {/* Estados del pH */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">
          Estados del pH
        </h2>

        <div className="grid gap-5">

          {/* pH bajo */}
          <div className="rounded-2xl p-6 bg-yellow-50 ring-1 ring-yellow-200 shadow-sm">
            <h3 className="font-semibold text-yellow-800 mb-2">
              pH bajo (menor a 7,2)
            </h3>

            <ul className="list-disc pl-5 text-sm text-yellow-900 space-y-1">
              <li>El agua se vuelve más ácida</li>
              <li>Puede causar ardor en ojos y piel</li>
              <li>Corrosión de partes metálicas</li>
            </ul>

            <p className="text-sm text-yellow-800 mt-3">
              👉 Se corrige usando <strong>elevador de pH</strong> (pH+).
            </p>
          </div>

          {/* pH ideal */}
          <div className="rounded-2xl p-6 bg-green-50 ring-1 ring-green-200 shadow-sm">
            <h3 className="font-semibold text-green-800 mb-2">
              pH ideal (entre 7,2 y 7,6)
            </h3>

            <ul className="list-disc pl-5 text-sm text-green-900 space-y-1">
              <li>El cloro actúa de forma eficiente</li>
              <li>Agua más clara y estable</li>
              <li>Mayor confort al nadar</li>
            </ul>

            <p className="text-sm text-green-800 mt-3">
              ✅ No requiere corrección.
            </p>
          </div>

          {/* pH alto */}
          <div className="rounded-2xl p-6 bg-red-50 ring-1 ring-red-200 shadow-sm">
            <h3 className="font-semibold text-red-800 mb-2">
              pH alto (mayor a 7,6)
            </h3>

            <ul className="list-disc pl-5 text-sm text-red-900 space-y-1">
              <li>El cloro pierde efectividad</li>
              <li>El agua puede verse turbia</li>
              <li>Formación de sarro</li>
            </ul>

            <p className="text-sm text-red-800 mt-3">
              👉 Se corrige usando <strong>reductor de pH</strong> (pH-).
            </p>
          </div>
        </div>
      </section>




      {/* Cuánto producto agregar */}
      <section className="rounded-3xl bg-white p-8 ring-1 ring-gray-200 space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">
          ¿Cuánto pH+ o pH- agregar por vez?
        </h2>

        <p className="text-sm text-gray-700">
          La cantidad que muestra la calculadora es la <strong>dosis total estimada</strong>.
          No debe aplicarse toda de una sola vez.
        </p>

        <p className="text-sm text-gray-700">
          Como regla general:
        </p>

        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
          <li>Aplicar entre <strong>30% y 50%</strong> de la cantidad total.</li>
          <li>Filtrar entre <strong>2 y 4 horas</strong>.</li>
          <li>Volver a medir el pH.</li>
          <li>Repetir solo si todavía está fuera de rango.</li>
        </ul>

        <p className="text-sm text-gray-600">
          ⚠️ No repetir la dosis completa varias veces.  
          La cantidad indicada es el total a repartir.
        </p>
      </section>




      {/* Cómo medir */}
      <section className="rounded-3xl bg-gray-50 p-8 ring-1 ring-gray-200 space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">
          ¿Cómo medir el pH?
        </h2>

        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
          <li>Tiras reactivas</li>
          <li>Kit de gotas (tester)</li>
          <li>Medidores digitales</li>
        </ul>

        <p className="text-sm text-gray-600">
          Medir al menos una vez por semana y siempre antes de agregar cloro.
        </p>
      </section>

      {/* Tips */}
      <section className="rounded-2xl bg-white p-6 ring-1 ring-gray-200 text-sm text-gray-600 space-y-2">
        <p>
          💡 Ajustar el pH siempre antes de aplicar cloro o realizar un shock.
        </p>
        <p>
          💡 Cambios bruscos de clima o lluvias fuertes pueden alterar el pH.
        </p>
      </section>

    </div>
  )
}
