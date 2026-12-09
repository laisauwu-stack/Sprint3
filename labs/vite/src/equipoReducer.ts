import type { Heroe } from "../../../packages/dominio/tipos";

export type AccionEquipo =
  | { tipo: "reclutar"; heroe: Heroe }
  | { tipo: "retirar"; id: number }
  | { tipo: "vaciar" };

export function equipoReducer(equipo: Heroe[], accion: AccionEquipo): Heroe[] {
  switch (accion.tipo) {
    case "reclutar":
      return equipo.some(heroe => heroe.id === accion.heroe.id)
        ? equipo
        : [...equipo, accion.heroe];
    case "retirar":
      return equipo.filter(heroe => heroe.id !== accion.id);
    case "vaciar":
      return [];
    default:
      return equipo;
  }
}
