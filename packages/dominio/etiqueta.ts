import type { Mision } from "./tipos";

export const etiquetaMision = (mision?: Partial<Mision> | null): string => {
  const { nombre = "Sin misión", presupuesto = 100 } = mision ?? {};
  const nombreVisible = mision?.nombre ?? nombre;

  return `${nombreVisible} / ${presupuesto}`;
};

export default etiquetaMision;
