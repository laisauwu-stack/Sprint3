export type AccionEquipo =
  | { tipo: "añadir"; id: number }
  | { tipo: "retirar"; id: number }
  | { tipo: "vaciar" };

export const MAXIMO_EQUIPO = 4;

export function equipoReducer(equipo: number[], accion: AccionEquipo): number[] {
  switch (accion.tipo) {
    case "añadir":
      if (equipo.includes(accion.id) || equipo.length >= MAXIMO_EQUIPO) {
        return equipo;
      }
      return [...equipo, accion.id];

    case "retirar":
      return equipo.filter(id => id !== accion.id);

    case "vaciar":
      return [];

    default:
      return equipo;
  }
}
