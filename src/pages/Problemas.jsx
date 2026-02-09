import ProblemaCard from "../components/ui/ProblemaCard"
import { problemas } from "../data/problemas"

export default function Problemas() {
  return (
    <div className="max-w-7xl mx-auto px-6 space-y-16">

      {/* Header */}
      <header className="max-w-3xl space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight text-slate-900">
          Problemas comunes del agua
        </h1>
        <p className="text-lg text-slate-600">
          Identificá rápidamente el problema de tu pileta y seguí los pasos
          recomendados para corregirlo.
        </p>
      </header>

      {/* Grid */}
      <div
        className="
          grid
          gap-8
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
        "
      >
        {problemas.map((p) => (
          <ProblemaCard
            key={p.slug}
            titulo={p.titulo}
            descripcion={p.descripcion}
            imagen={p.imagen}
            slug={p.slug}
          />
        ))}
      </div>

    </div>
  )
}
