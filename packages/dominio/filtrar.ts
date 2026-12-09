import type { Heroe } from "./tipos";

export const filtrarHeroes = (heroes: Heroe[], busqueda: string): Heroe[] => {
  const termino = busqueda.trim().toLocaleLowerCase("es");

  if (termino === "") return heroes;

  return heroes.filter(heroe =>
    heroe.nombre.toLocaleLowerCase("es").includes(termino)
  );
};
