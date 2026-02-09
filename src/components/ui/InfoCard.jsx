export default function InfoCard({ titulo, children }) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-card space-y-3">
      <h2 className="text-lg font-semibold text-brand-dark">
        {titulo}
      </h2>

      <div className="text-slate-700 leading-relaxed">
        {children}
      </div>
    </section>
  )
}
