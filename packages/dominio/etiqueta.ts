import type { Mision } from "./tipos";

export type EtiquetaMision = Pick<Mision, "nombre" | "presupuesto">;

export const etiquetaMision = (mision?: Partial<Mision> | null): EtiquetaMision => {
  const {
    nombre = mision?.nombre ?? "Sin misión",
    presupuesto = mision?.presupuesto ?? 100
  } = mision ?? {};

  return { nombre, presupuesto };
};

export default etiquetaMision;
