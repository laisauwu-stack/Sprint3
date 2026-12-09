import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import { EquipoProvider } from "./EquipoContext";
import "./style.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <EquipoProvider>
      <App />
    </EquipoProvider>
  </React.StrictMode>
);
