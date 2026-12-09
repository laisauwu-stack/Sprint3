import type { Heroe } from "./tipos";

export type ResumenEquipo = {
  coste: number;
  potencia: number;
  roles: string[];
};

export const resumirEquipo = (heroes: Heroe[]): ResumenEquipo => {
  return heroes.reduce<ResumenEquipo>(
    (resumen, heroe) => {
      resumen.coste += heroe.coste;
      resumen.potencia += heroe.fuerza + heroe.inteligencia + heroe.velocidad;

      if (!resumen.roles.includes(heroe.rol)) {
        resumen.roles.push(heroe.rol);
      }

      return resumen;
    },
    { coste: 0, potencia: 0, roles: [] }
  );
};
