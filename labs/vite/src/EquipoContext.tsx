import { createContext, useContext, useReducer } from "react";
import type { ReactNode } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { equipoReducer } from "./equipoReducer";

type EquipoContexto = {
  equipo: Heroe[];
  reclutar: (heroe: Heroe) => void;
  retirar: (id: number) => void;
  vaciar: () => void;
};

const EquipoContext = createContext<EquipoContexto | undefined>(undefined);

type EquipoProviderProps = {
  children: ReactNode;
};

export function EquipoProvider({ children }: EquipoProviderProps) {
  const [equipo, dispatch] = useReducer(equipoReducer, []);

  const reclutar = (heroe: Heroe) => {
    dispatch({ tipo: "reclutar", heroe });
  };

  const retirar = (id: number) => {
    dispatch({ tipo: "retirar", id });
  };

  const vaciar = () => {
    dispatch({ tipo: "vaciar" });
  };

  return (
    <EquipoContext.Provider value={{ equipo, reclutar, retirar, vaciar }}>
      {children}
    </EquipoContext.Provider>
  );
}

export function useEquipo() {
  const contexto = useContext(EquipoContext);

  if (!contexto) {
    throw new Error("useEquipo debe utilizarse dentro de EquipoProvider");
  }

  return contexto;
}
