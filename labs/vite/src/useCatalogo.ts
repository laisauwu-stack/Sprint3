import { useEffect, useState } from "react";
import { cargarJSON } from "../../../packages/dominio/cargar";
import { validarCatalogo } from "../../../packages/dominio/esquemas";
import type { Heroe } from "../../../packages/dominio/tipos";

export function useCatalogo(url: string) {
  const [heroes, setHeroes] = useState<Heroe[]>([]);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setCargando(true);
    setError("");
    setHeroes([]);

    cargarJSON<{ heroes: Heroe[] }>(url, controller.signal)
      .then(datos => {
        if (!controller.signal.aborted) {
          setHeroes(validarCatalogo(datos));
        }
      })
      .catch(e => {
        if (!controller.signal.aborted) setError(String(e));
      })
      .finally(() => {
        if (!controller.signal.aborted) setCargando(false);
      });

    return () => controller.abort();
  }, [url, intento]);

  const reintentar = () => {
    setIntento(numero => numero + 1);
  };

  const validarDatos = (valor: unknown) => {
    try {
      setHeroes(validarCatalogo(valor));
      setError("");
    } catch (e) {
      setHeroes([]);
      setError(String(e));
    }
  };

  return { heroes, error, cargando, reintentar, validarDatos };
}
