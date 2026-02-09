import { NavLink } from "react-router-dom"

export default function Header() {
  const base =
    "px-3 py-2 rounded-lg text-sm font-medium transition"

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-sky-100">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="text-lg font-semibold text-brand-dark">
          💧 Guía de Pileta
        </div>

        <nav className="flex gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${base} ${
                isActive
                  ? "bg-brand text-white"
                  : "text-slate-700 hover:bg-sky-100"
              }`
            }
          >
            Inicio
          </NavLink>

          <NavLink
            to="/problemas"
            className={({ isActive }) =>
              `${base} ${
                isActive
                  ? "bg-brand text-white"
                  : "text-slate-700 hover:bg-sky-100"
              }`
            }
          >
            Problemas
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
