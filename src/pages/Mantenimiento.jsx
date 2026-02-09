import { useState } from "react"
import { rutina } from "../data/rutina"
import InfoCard from "../components/ui/InfoCard"
import { Link } from "react-router-dom"

export default function Mantenimiento() {
  const [modo, setModo] = useState("temporada")

  return (
    <div className="max-w-3xl space-y-14">

      {/* Header */}
      <header className="rounded-3xl bg-gradient-to-br from-blue-600 to-cyan-500 p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold">
          Mantenimiento de la pileta
        </h1>

        <p className="text-blue-50 text-lg">
          Guía general para mantener el agua en buen estado durante todo el año.
        </p>
      </header>

      {/* pH del agua */}
      <section className="rounded-3xl bg-white p-8 shadow-md ring-1 ring-gray-200 space-y-5">
        <h2 className="text-xl font-semibold text-gray-900">
          pH del agua
        </h2>

        <p className="text-gray-700 text-sm">
          El pH indica qué tan ácida o alcalina está el agua. Mantenerlo en rango es
          clave para que el cloro funcione correctamente y evitar irritaciones.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div className="rounded-xl bg-blue-50 p-4 ring-1 ring-blue-200">
            <p className="font-semibold text-blue-900 mb-1">
              Rango ideal
            </p>
            <p className="text-blue-800">
              Entre <strong>7,2 y 7,6</strong>
            </p>
          </div>

          <div className="rounded-xl bg-emerald-50 p-4 ring-1 ring-emerald-200">
            <p className="font-semibold text-emerald-900 mb-1">
              Medición
            </p>
            <p className="text-emerald-800">
              Medir al menos 1 vez por semana con tiras, gotero o tester.
            </p>
          </div>
        </div>

        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
          <li>pH alto: el cloro pierde efectividad y el agua se ve opaca</li>
          <li>pH bajo: puede causar irritación en ojos y piel</li>
        </ul>

        <p className="text-sm text-gray-600">
          Antes de agregar cloro, el pH debería estar dentro del rango ideal.
        </p>

        <p className="text-sm text-gray-600">
          Ajustar el pH siempre antes de agregar cloro. Luego de corregir el ph,
          filtrar al menos <strong>2 a 4 horas</strong> y volver a medir.
        </p>

        <Link
          to="/ph"
          className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          Ver guía completa de pH →
        </Link>
      </section>
      

      {/* Cloro shock */}
      <InfoCard titulo="Cloro shock">
        {modo === "temporada" ? (
          <>
            <p className="text-sm text-gray-700 mb-3">
              El cloro shock es una dosis alta de cloro utilizada para eliminar
              bacterias, algas y materia orgánica acumulada en el agua.
            </p>

            <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
              <li>Se usa cuando el agua está turbia, verdosa o con mal olor.</li>
              <li>También es recomendable luego de lluvias intensas o mucho uso.</li>
              <li>Debe aplicarse preferentemente al atardecer.</li>
              <li>Mantener el filtrado encendido varias horas después.</li>
            </ul>

            <p className="text-sm text-gray-500 italic mt-3">
              Antes de aplicar cloro shock, el pH debe estar entre 7,2 y 7,6 para que
              el tratamiento sea efectivo.
            </p>
          </>
        ) : (
          <>
            <p className="text-sm text-gray-700 mb-3">
              Fuera de temporada, el cloro shock no se utiliza de forma regular.
            </p>

            <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
              <li>Solo se aplica si el agua se pone verde o muy sucia.</li>
              <li>No es parte del mantenimiento preventivo.</li>
              <li>Se utiliza como acción correctiva puntual.</li>
            </ul>

            <p className="text-sm text-gray-500 italic mt-3">
              Incluso fuera de temporada, es importante corregir el pH antes de
              aplicar cloro shock.
            </p>
          </>
        )}

        <p className="mt-4 rounded-xl bg-blue-50 p-4 text-sm text-blue-800 ring-1 ring-blue-200">
          Para calcular la dosis exacta de cloro shock según tu pileta,{" "}
          <Link to="/herramientas" className="underline font-medium">
            abrí la calculadora de cloro
          </Link>.
        </p>


        <p className="mt-3 text-sm text-gray-600 italic">
          ⚠️ Luego de aplicar cloro shock, no usar la pileta hasta que
          el nivel de cloro vuelva a valores normales (generalmente 24 horas).
        </p>

      </InfoCard>

      {/* Rutina */}
      <section className="space-y-8">
        <div className="rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200 space-y-3">
          <h2 className="text-xl font-semibold text-gray-900">
            Rutina según uso de la pileta
          </h2>

          <p className="text-sm text-gray-600">
            Elegí si la pileta está en uso o fuera de temporada para ver la rutina
            recomendada.
          </p>

          <div className="inline-flex rounded-xl bg-white p-1 shadow-sm ring-1 ring-gray-300">
            <button
              onClick={() => setModo("temporada")}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition ${
                modo === "temporada"
                  ? "bg-blue-600 text-white shadow"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              🏊 En temporada
            </button>

            <button
              onClick={() => setModo("fuera")}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition ${
                modo === "fuera"
                  ? "bg-blue-600 text-white shadow"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              ❄️ Fuera de temporada
            </button>
          </div>
          
          <p className="text-sm text-gray-600">
            Esta es una rutina orientativa. Ajustá frecuencias según clima,
            uso y estado del agua.
          </p>
        </div>

        

        <InfoCard titulo={rutina.cloro[modo].titulo}>
          <p className="text-sm text-gray-600 mb-3">
            {rutina.cloro[modo].objetivo}
          </p>

          <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
            {rutina.cloro[modo].items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <p className="text-sm text-gray-500 italic mt-3">
            {rutina.cloro[modo].nota}
          </p>
        </InfoCard>

        <InfoCard titulo={rutina.filtrado[modo].titulo}>
          <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
            {rutina.filtrado[modo].items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </InfoCard>

        <InfoCard titulo={rutina.cepillado[modo].titulo}>
          <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
            {rutina.cepillado[modo].items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </InfoCard>

        <InfoCard titulo={rutina.alguicida.titulo}>
          <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
            {rutina.alguicida.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <p className="text-sm text-gray-500 italic mt-2">
            {rutina.alguicida.nota}
          </p>
        </InfoCard>
      </section>
    </div>
  )
}
