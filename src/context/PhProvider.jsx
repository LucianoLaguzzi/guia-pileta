import { useState } from "react"
import { PhContext } from "./phContext"



export function PhProvider({ children }) {
  const [phActual, setPhActual] = useState("")

  return (
    <PhContext.Provider value={{ phActual, setPhActual }}>
      {children}
    </PhContext.Provider>
  )
}
