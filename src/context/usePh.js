import { useContext } from "react"
import { PhContext } from "./phContext"


export function usePh() {
  return useContext(PhContext)
}
