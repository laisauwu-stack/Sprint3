import type { Heroe } from "./tipos";

export const reclutar = (equipo: Heroe[], heroe: Heroe): Heroe[] => {
  if (equipo.some(integrante => integrante.id === heroe.id) || equipo.length >= 4) {
    return equipo;
  }

  return [...equipo, heroe];
};

export const sumarCreditos = (...creditos: number[]): number => {
  return creditos.reduce((total, credito) => total + credito, 0);
};
