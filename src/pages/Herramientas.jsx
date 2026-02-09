import { useState } from "react"
import { pileta } from "../data/pileta"
import { Link } from "react-router-dom"
import { usePh } from "../context/usePh"

export default function Herramientas() {
  const [tipo, setTipo] = useState("granulado")
  const [estado, setEstado] = useState("mantenimiento")
  const { phActual, setPhActual } = usePh()

  /* =====================
     CLORO NORMAL
     Refuerzo / mantenimiento
  ====================== */
  function calcularCloro() {
    const litros = pileta.volumen

    if (tipo === "granulado") {
      switch (estado) {
        case "mantenimiento":
          return Math.round(litros * 0.0035) // ~60 g
        case "turbia":
          return Math.round(litros * 0.006) // ~100 g
        case "verde":
          return Math.round(litros * 0.015) // ~260 g
        default:
          return 0
      }
    }

    if (tipo === "liquido") {
      switch (estado) {
        case "mantenimiento":
          return Math.round(litros * 0.12) // ~2 L
        case "turbia":
          return Math.round(litros * 0.25) // ~4 L
        case "verde":
          return Math.round(litros * 0.5) // ~8,5 L
        default:
          return 0
      }
    }

    return 0
  }

  /* =====================
     CLORO SHOCK
     Tratamiento fuerte
  ====================== */
  function calcularCloroShock() {
    const litros = pileta.volumen

    switch (estado) {
      case "verde":
        return Math.round(litros * 0.029) // ~500 g
      case "turbia":
        return Math.round(litros * 0.017) // ~300 g
      case "mantenimiento":
        return Math.round(litros * 0.01) // ~170 g ocasional
      default:
        return null
    }
  }

  /* =====================
     ALGUICIDA (Nataclor)
     PREVENTIVO semanal
     NO es tratamiento de algas
  ====================== */
  function calcularAlguicida() {
    const litros = pileta.volumen

    // 1 L cada 100.000 L → 0,01 ml por litro
    const dosisBase = litros * 0.01

    switch (estado) {
      case "mantenimiento":
        return Math.round(dosisBase) // dosis semanal preventiva
      case "turbia":
        return Math.round(dosisBase * 1.2) // leve refuerzo
      case "verde":
        return Math.round(dosisBase * 1.5) // apoyo post-shock
      default:
        return null
    }
  }

  /* =====================
     CLARIFICADOR (Nataclor)
     MISMA DOSIS
     cambia el momento de uso
  ====================== */
  function calcularClarificador() {
    // 50 ml cada 10.000 L → 0,005 ml por litro
    if (estado === "turbia" || estado === "verde") {
      return Math.round(pileta.volumen * 0.005)
    }
    return null
  }

  /* =====================
     pH
     NO TOCAR
  ====================== */
  function calcularPh() {
    const ph = parseFloat(phActual)
    if (isNaN(ph)) return null

    const volumenBase = pileta.volumen / 10000
    const diferencia = Math.abs(ph - 7.4)
    const dosis = Math.round((diferencia / 0.2) * 100 * volumenBase)

    if (ph > 7.6) return { tipo: "bajar", producto: "pH-", cantidad: dosis }
    if (ph < 7.2) return { tipo: "subir", producto: "pH+", cantidad: dosis }
    return { tipo: "ok" }
  }

  const resultadoCloro = calcularCloro()
  const resultadoCloroShock = calcularCloroShock()
  const resultadoAlguicida = calcularAlguicida()
  const resultadoClarificador = calcularClarificador()
  const resultadoPh = calcularPh()

  return (
    <section className="max-w-2xl mx-auto space-y-14">

      {/* Header */}
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold text-slate-900">
          Herramientas
        </h1>
        <p className="text-slate-600 text-lg">
          Calculadoras según el estado del agua y tu pileta.
        </p>
      </header>

      {/* Datos pileta */}
      <section className="rounded-3xl bg-gradient-to-br from-sky-50 to-white ring-1 ring-sky-200 p-6 space-y-2">
        <h2 className="text-lg font-semibold text-sky-900">
          📐 Datos de la pileta
        </h2>
        <p className="text-sm text-slate-700">
          {pileta.largo} m × {pileta.ancho} m · Prof. {pileta.profundidad} m
        </p>
        <p className="text-xl font-semibold text-slate-900">
          {pileta.volumen.toLocaleString()} litros
        </p>
      </section>

      {/* Cloro normal */}
      <section className="rounded-3xl bg-white ring-1 ring-slate-200 p-6 space-y-6">
        <h2 className="text-xl font-semibold text-slate-900">
          🧴 Cloro normal
        </h2>

        <Select
          label="Tipo de cloro"
          value={tipo}
          onChange={setTipo}
          options={[
            { value: "granulado", label: "Cloro granulado" },
            { value: "liquido", label: "Cloro líquido" }
          ]}
        />

        <Select
          label="Estado del agua"
          value={estado}
          onChange={setEstado}
          options={[
            { value: "mantenimiento", label: "Mantenimiento normal" },
            { value: "turbia", label: "Agua turbia" },
            { value: "verde", label: "Agua verde" }
          ]}
        />

        <div className="rounded-2xl bg-blue-600 text-white p-5 space-y-1">
          <p className="text-sm opacity-90">Agregar aproximadamente</p>
          <p className="text-3xl font-bold">
            {resultadoCloro} {tipo === "granulado" ? "g" : "ml"}
          </p>
          <p className="text-xs opacity-80">
            Dosis orientativa. Ajustar según producto.
          </p>
        </div>

        <p className="text-xs text-slate-500">
          El cloro granulado se usa como refuerzo ocasional, no de forma diaria.
        </p>
      </section>

      {/* Cloro Shock */}
      {resultadoCloroShock && (
        <section className="rounded-3xl bg-blue-50 ring-1 ring-blue-200 p-6 space-y-3">
          <h2 className="text-lg font-semibold text-blue-900">
            ⚡ Cloro Shock
          </h2>

          <p className="text-2xl font-bold text-blue-900">
            {resultadoCloroShock} g aprox.
          </p>

          <p className="text-sm text-blue-800">
            Usar cuando el agua está turbia, verde o después de lluvias intensas.
          </p>

          <p className="text-xs text-blue-700 italic">
            Antes de aplicar, asegurarse que el pH esté entre 7,2 y 7,6 y mantener el filtrado varias horas.
          </p>
        </section>
      )}

      {/* Clarificador */}
      {resultadoClarificador && (
        <section className="rounded-3xl bg-purple-50 ring-1 ring-purple-200 p-6 space-y-3">
          <h2 className="text-lg font-semibold text-purple-900">
            💧 Clarificador
          </h2>

          <p className="text-2xl font-bold text-purple-900">
            {resultadoClarificador} ml
          </p>

          <p className="text-sm text-purple-800">
            {estado === "verde"
              ? "Usar luego del cloro shock, cuando el agua queda blanquecina. Dejar reposar y aspirar en desagote."
              : "Usar si el agua está turbia. Dejar reposar 6–8 hs sin filtrar y luego aspirar en desagote."}
          </p>
        </section>
      )}

      {/* Alguicida */}
      {resultadoAlguicida && (
        <section className="rounded-3xl bg-emerald-50 ring-1 ring-emerald-200 p-6 space-y-3">
          <h2 className="text-lg font-semibold text-emerald-900">
            🌿 Alguicida
          </h2>

          <p className="text-2xl font-bold text-emerald-900">
            {resultadoAlguicida} ml
          </p>

          <p className="text-sm text-emerald-800">
            {estado === "verde"
              ? "Preventivo de refuerzo. No reemplaza cloro ni cloro shock."
              : "Dosis preventiva semanal para evitar formación de algas."}
          </p>
        </section>
      )}

      {/* pH */}
      <section className="rounded-3xl bg-white ring-1 ring-slate-200 p-6 space-y-5">
        <h2 className="text-xl font-semibold text-slate-900">
          ⚖️ Ajuste de pH
        </h2>

        <p className="text-sm text-slate-600">
          Ingresá el pH actual medido. El objetivo es <strong>7,4</strong>.
        </p>

        <input
          type="number"
          step="0.1"
          placeholder="Ej: 8.0"
          value={phActual}
          onChange={(e) => setPhActual(e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-lg
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {resultadoPh && resultadoPh.tipo === "ok" && (
          <div className="rounded-xl bg-green-100 text-green-900 p-4 text-sm">
            ✅ El pH está dentro del rango ideal. No es necesario corregir.
          </div>
        )}

        {resultadoPh && resultadoPh.tipo !== "ok" && (
          <div className="rounded-xl bg-amber-100 text-amber-900 p-5 space-y-2">
            <p className="font-semibold">
              {resultadoPh.producto} recomendado
            </p>

            <p className="text-sm opacity-80">
              Cantidad total aproximada
            </p>

            <p className="text-2xl font-bold">
              ≈ {resultadoPh.cantidad} g
            </p>

            <p className="text-sm">
              Esta es la <strong>cantidad total</strong>.  
              Dividirla en <strong>2 o 3 aplicaciones</strong>, filtrando y midiendo entre cada una.
            </p>
          </div>
        )}

        <Link
          to="/ph"
          className="inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          Ver guía completa de pH →
        </Link>
      </section>

    </section>
  )
}

/* =====================
   Select reutilizable
====================== */
function Select({ label, value, onChange, options }) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3
                   focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}
