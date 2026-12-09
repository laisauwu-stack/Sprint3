import type { Heroe } from "./tipos";

export type ResumenEquipo = {
  coste: number;
  potencia: number;
  roles: string[];
};

export const resumirEquipo = (heroes: Heroe[]): ResumenEquipo => {
  const coste = heroes.reduce((total, heroe) => total + heroe.coste, 0);

  const sumaPotencia = heroes.reduce(
    (total, heroe) =>
      total + heroe.fuerza + heroe.inteligencia + heroe.velocidad,
    0
  );

  const roles = [...new Set(heroes.map(heroe => heroe.rol))];

  return {
    coste,
    potencia: Math.round(sumaPotencia / 3),
    roles
  };
};
