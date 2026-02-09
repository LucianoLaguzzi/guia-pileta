import { Routes, Route } from "react-router-dom"
import Header from "./components/layout/Header"

import Home from "./pages/Home"
import Herramientas from "./pages/Herramientas"
import Problemas from "./pages/Problemas"
import ProblemaDetalle from "./pages/ProblemaDetalle"
import Mantenimiento from "./pages/Mantenimiento"
import Filtrado from "./pages/Filtrado"
import Ph from "./pages/Ph"

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-background text-slate-800">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-12">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/problemas" element={<Problemas />} />
          <Route path="/problemas/:slug" element={<ProblemaDetalle />} />
          <Route path="/mantenimiento" element={<Mantenimiento />} />
          <Route path="/herramientas" element={<Herramientas />} />
          <Route path="/ph" element={<Ph />} />
          <Route path="/filtrado" element={<Filtrado />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
