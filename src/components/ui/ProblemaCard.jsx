import { Link } from "react-router-dom"

export default function ProblemaCard({ titulo, descripcion, imagen, slug }) {
  return (
    <Link
      to={`/problemas/${slug}`}
      className="
        group
        flex
        flex-col
        overflow-hidden
        rounded-3xl
        bg-white
        ring-1 ring-slate-200
        shadow-sm
        transition
        hover:-translate-y-1
        hover:shadow-lg
        hover:ring-slate-300
      "
    >
      {/* Imagen */}
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={imagen}
          alt={titulo}
          className="
            h-full w-full object-cover
            transition-transform duration-300
            group-hover:scale-105
          "
        />
      </div>

      {/* Contenido */}
      <div className="flex flex-col gap-2 p-5">
        <h3 className="text-lg font-semibold text-slate-900 leading-snug">
          {titulo}
        </h3>

        <p className="text-sm text-slate-600 leading-relaxed">
          {descripcion}
        </p>

        <span className="mt-auto text-sm font-medium text-brand">
          Ver detalle →
        </span>
      </div>
    </Link>
  )
}
