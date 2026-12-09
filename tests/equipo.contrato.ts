import type { AccionEquipo } from "../packages/dominio/equipoReducer";

type ReducerEquipo = (
  equipo: number[],
  accion: AccionEquipo
) => number[];

export function probarReducer(reducer: ReducerEquipo): boolean {
  try {
    const comprobar = (
      estadoInicial: number[],
      accion: AccionEquipo,
      esperado: number[]
    ): boolean => {
      const copiaOriginal = [...estadoInicial];
      const resultado = reducer(estadoInicial, accion);

      return (
        Array.isArray(resultado) &&
        JSON.stringify(resultado) === JSON.stringify(esperado) &&
        JSON.stringify(estadoInicial) === JSON.stringify(copiaOriginal)
      );
    };

    return (
      comprobar([1, 2], { tipo: "añadir", id: 3 }, [1, 2, 3]) &&
      comprobar([1, 2], { tipo: "retirar", id: 1 }, [2]) &&
      comprobar([1, 2], { tipo: "vaciar" }, []) &&
      comprobar([1, 2], { tipo: "añadir", id: 2 }, [1, 2]) &&
      comprobar(
        [1, 2, 3, 4],
        { tipo: "añadir", id: 5 },
        [1, 2, 3, 4]
      )
    );
  } catch {
    return false;
  }
}
