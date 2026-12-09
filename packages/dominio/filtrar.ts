import type { Heroe } from "./tipos";

export const filtrarHeroes = (heroes: Heroe[], texto: string): Heroe[] => {
  const busqueda = texto.trim().toLocaleLowerCase();

  return heroes.filter(heroe =>
    heroe.nombre.trim().toLocaleLowerCase().includes(busqueda)
  );
};
