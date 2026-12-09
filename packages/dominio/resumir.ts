import type { Heroe } from "./tipos";

export type ResumenEquipo = {
  coste: number;
  potencia: number;
  roles: string[];
};

export const resumirEquipo = (heroes: Heroe[]): ResumenEquipo => {
  const resumen = heroes.reduce<ResumenEquipo>(
    (acumulado, heroe) => {
      acumulado.coste += heroe.coste;
      acumulado.potencia += heroe.fuerza + heroe.inteligencia + heroe.velocidad;

      if (!acumulado.roles.includes(heroe.rol)) {
        acumulado.roles.push(heroe.rol);
      }

      return acumulado;
    },
    { coste: 0, potencia: 0, roles: [] }
  );

  if (heroes.length > 0) {
    resumen.potencia = Math.round(resumen.potencia / heroes.length);
  }

  return resumen;
};
