import { Link } from "react-router-dom"

export default function HomeAreaCard({ title, description, to, color }) {
  return (
    <Link
      to={to}
      className="
        group relative overflow-hidden rounded-3xl bg-white
        p-6 shadow-card transition hover:-translate-y-1
      "
    >
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition bg-gradient-to-br ${color}`}
      />

      <h3 className="text-xl font-semibold text-slate-900 mb-2">
        {title}
      </h3>

      <p className="text-slate-600">
        {description}
      </p>
    </Link>
  )
}
