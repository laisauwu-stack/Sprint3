import type { Heroe } from "../../../../packages/dominio/tipos";

const heroeConCosteIncorrecto = {
  id: 999,
  nombre: "Héroe de prueba inválido",
  rol: "Explorador",
  coste: "muchos créditos",
  fuerza: 70,
  inteligencia: 80,
  velocidad: 90
};

export const catalogoInvalido: unknown = {
  heroes: [heroeConCosteIncorrecto as unknown as Heroe]
};
