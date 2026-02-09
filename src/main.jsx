import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import App from "./App"
import "./index.css"
import { PhProvider } from "./context/PhProvider"




ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <PhProvider>
        <App />
      </PhProvider>
    </BrowserRouter>
  </React.StrictMode>
)
