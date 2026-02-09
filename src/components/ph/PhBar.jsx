import { Link } from "react-router-dom"
import { usePh } from "../../context/usePh"

export default function PhBar() {
  const { phActual } = usePh()
  const ph = parseFloat(phActual)

  const estado =
    isNaN(ph)
      ? "sin-dato"
      : ph < 7.2
      ? "bajo"
      : ph > 7.6
      ? "alto"
      : "ideal"

  const estadoConfig = {
    "sin-dato": {
      bg: "bg-gray-50",
      ring: "ring-gray-200",
      text: "text-gray-600",
      titulo: "Sin medición",
      descripcion: "Ingresá tu valor de pH para ver el estado del agua."
    },
    bajo: {
      bg: "bg-yellow-50",
      ring: "ring-yellow-200",
      text: "text-yellow-900",
      titulo: "pH Bajo",
      descripcion: "El agua está ácida. Corregí usando pH+."
    },
    ideal: {
      bg: "bg-green-50",
      ring: "ring-green-200",
      text: "text-green-900",
      titulo: "pH Ideal",
      descripcion: "El agua está balanceada y el cloro funciona correctamente."
    },
    alto: {
      bg: "bg-red-50",
      ring: "ring-red-200",
      text: "text-red-900",
      titulo: "pH Alto",
      descripcion: "El agua está alcalina. Corregí usando pH-."
    }
  }

  const cfg = estadoConfig[estado]

  const porcentaje = isNaN(ph)
    ? 0
    : Math.min(Math.max((ph / 14) * 100, 0), 100)

  return (
    <div
      className={`
        rounded-3xl p-8 ring-1 shadow-md
        ${cfg.bg} ${cfg.ring}
      `}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h3 className={`text-xl font-semibold ${cfg.text}`}>
            {cfg.titulo}
          </h3>
          <p className="text-sm opacity-80">
            {cfg.descripcion}
          </p>
        </div>

        {!isNaN(ph) && (
          <div
            className={`
              rounded-2xl px-4 py-2 text-3xl font-bold
              bg-white shadow-sm ring-1 ${cfg.ring}
              ${cfg.text}
            `}
          >
            {ph.toFixed(1)}
          </div>
        )}
      </div>

      {/* Gauge */}
      <div className="space-y-3">

        <div className="relative h-3 rounded-full bg-white/60 overflow-hidden">

          {/* Rango ideal */}
          <div
            className="absolute h-full bg-green-400"
            style={{
              left: `${(7.2 / 14) * 100}%`,
              width: `${((7.6 - 7.2) / 14) * 100}%`
            }}
          />

          {/* Progreso */}
          {!isNaN(ph) && (
            <div
              className={`
                absolute left-0 top-0 h-full
                ${estado === "ideal"
                  ? "bg-green-500"
                  : estado === "bajo"
                  ? "bg-yellow-400"
                  : "bg-red-400"}
              `}
              style={{ width: `${porcentaje}%` }}
            />
          )}
        </div>

        {/* Escala */}
        <div className="flex justify-between text-xs text-gray-500">
          <span>0</span>
          <span>7</span>
          <span>14</span>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center justify-between text-sm">

        <p className="text-gray-500">
          Valor cargado desde{" "}
          <Link to="/herramientas" className="underline text-blue-600">
            Herramientas
          </Link>
        </p>

        <span
          className={`
            rounded-full px-3 py-1 text-xs font-medium
            ${estado === "ideal"
              ? "bg-green-100 text-green-800"
              : estado === "bajo"
              ? "bg-yellow-100 text-yellow-800"
              : estado === "alto"
              ? "bg-red-100 text-red-800"
              : "bg-gray-200 text-gray-600"}
          `}
        >
          {estado === "sin-dato" ? "—" : estado.toUpperCase()}
        </span>
      </div>
    </div>
  )
}
