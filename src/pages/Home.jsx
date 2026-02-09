import HomeAreaCard from "../components/ui/HomeAreaCard"

export default function Home() {
  return (
    <div className="space-y-20">

      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-500 to-cyan-400 text-white p-10 sm:p-14 shadow-card">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
            Mantenimiento claro y simple para tu pileta
          </h1>

          <p className="mt-4 text-white/90 text-lg">
            Resolvé problemas del agua, entendé los selectores y usá productos
            sin mandarte cagadas.
          </p>
        </div>
      </section>
      
      {/* ÁREAS */}
      <section className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <HomeAreaCard
          title="Problemas del agua"
          description="Agua turbia, verde, espuma y más."
          to="/problemas"
          color="from-red-400 to-rose-500"
        />

        <HomeAreaCard
          title="Mantenimiento"
          description="Rutinas, cloro, pH y cuidados."
          to="/mantenimiento"
          color="from-emerald-400 to-teal-500"
        />

        <HomeAreaCard
          title="Herramientas"
          description="Calculadoras simples y prácticas."
          to="/herramientas"
          color="from-indigo-400 to-blue-500"
        />

        <HomeAreaCard
          title="Filtrado"
          description="Bomba, filtro y barrefondo."
          to="/filtrado"
          color="from-sky-400 to-cyan-500"
        />
      </section>

    </div>
  )
}
