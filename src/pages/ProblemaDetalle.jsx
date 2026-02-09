import { useParams, Link } from "react-router-dom"
import { problemas } from "../data/problemas"
import InfoCard from "../components/ui/InfoCard"

export default function ProblemaDetalle() {
  const { slug } = useParams()
  const problema = problemas.find(p => p.slug === slug)

  if (!problema) return <p>No encontrado</p>

  return (
    <article className="max-w-4xl mx-auto space-y-16">

      {/* Imagen principal */}
      <div className="overflow-hidden rounded-3xl ring-1 ring-slate-200">
        <img
          src={problema.imagen}
          alt={problema.titulo}
          className="w-full object-cover"
        />
      </div>

      {/* Header */}
      <header className="space-y-4 max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight text-slate-900">
          {problema.titulo}
        </h1>
        <p className="text-lg text-slate-600">
          {problema.descripcion}
        </p>
      </header>

      {/* Alertas */}
      <div className="space-y-4 max-w-3xl">
        {problema.prioridad === "alta" && (
          <div className="rounded-2xl bg-red-50 ring-1 ring-red-200 p-5 text-red-900">
            ⚠️ <strong>Atención inmediata.</strong>
          </div>
        )}

        {problema.primerPaso && (
          <div className="rounded-2xl bg-sky-50 ring-1 ring-sky-200 p-5 text-sky-900">
            👉 <strong>Primer paso:</strong> {problema.primerPaso}
          </div>
        )}
      </div>

      {/* Contenido */}
      <div className="grid gap-8 max-w-3xl">
        <InfoCard titulo="¿Qué es?">
          {problema.queEs}
        </InfoCard>

        <InfoCard titulo="¿Por qué pasa?">
          <ul className="list-disc pl-5 space-y-1">
            {problema.porQuePasa.map((i, idx) => (
              <li key={idx}>{i}</li>
            ))}
          </ul>
        </InfoCard>

        <InfoCard titulo="¿Qué hacer?">
          <ul className="list-disc pl-5 space-y-1">
            {problema.queHacer.map((i, idx) => (
              <li key={idx}>{i}</li>
            ))}
          </ul>
        </InfoCard>

        <InfoCard titulo="¿Qué NO hacer?">
          <ul className="list-disc pl-5 space-y-1">
            {problema.queNoHacer.map((i, idx) => (
              <li key={idx}>{i}</li>
            ))}
          </ul>
        </InfoCard>
      </div>

      {/* Links relacionados */}
      {problema.verMas && (
        <div className="space-y-3 max-w-3xl">
          <p className="text-sm text-slate-500">
            Información relacionada
          </p>

          <div className="flex flex-wrap gap-4">
            {problema.verMas.map(link => (
              <Link
                key={link}
                to={link}
                className="text-sm font-medium text-brand hover:underline"
              >
                {link === "/filtrado" && "Filtrado y limpieza"}
                {link === "/ph" && "Guía de pH"}
                {link === "/mantenimiento" && "Mantenimiento"}
              </Link>
            ))}
          </div>
        </div>
      )}

    </article>
  )
}
