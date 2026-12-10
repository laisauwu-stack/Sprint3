export interface Evidencia {
  paso: number;
  ruta: string;
  simbolo: string;
  prueba: string;
}

export interface ResultadoEntrega {
  lista: boolean;
  faltantes: number[];
}

export function revisarEntrega(
  evidencias: Evidencia[]
): ResultadoEntrega {
  const faltantes = Array.from(
    { length: 29 },
    (_, indice) => indice + 1
  ).filter((paso) => {
    const coincidencias = evidencias.filter(
      (evidencia) => evidencia.paso === paso
    );

    return (
      coincidencias.length !== 1 ||
      !coincidencias.every(
        (evidencia) =>
          evidencia.ruta.trim() !== "" &&
          evidencia.simbolo.trim() !== "" &&
          evidencia.prueba.trim() !== ""
      )
    );
  });

  return {
    lista: faltantes.length === 0,
    faltantes,
  };
}
