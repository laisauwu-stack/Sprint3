import { useEffect, useRef, useState } from "react";
import { cargarJSON } from "../../../packages/dominio/cargar";
import { validarCatalogo } from "../../../packages/dominio/esquemas";
import { esObjeto, type EstadoCarga } from "../../../packages/dominio/estado";
import type { Heroe } from "../../../packages/dominio/tipos";

function obtenerMensajeError(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (esObjeto(error) && typeof error.message === "string") return error.message;
  return "Ocurrió un error inesperado";
}

export function useCatalogo() {
  const [estado, setEstado] = useState<EstadoCarga<Heroe[]>>({ estado: "cargando" });
  const [intento, setIntento] = useState(0);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    controllerRef.current = controller;

    const cargarCatalogo = async () => {
      setEstado({ estado: "cargando" });

      try {
        const baseUrl = import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1";
        const respuesta = await cargarJSON<unknown>(baseUrl + "/catalogo", controller.signal);
        const heroes = validarCatalogo(respuesta);

        if (!controller.signal.aborted) {
          setEstado({ estado: "listo", datos: heroes });
        }
      } catch (error: unknown) {
        if (controller.signal.aborted) return;
        setEstado({ estado: "error", mensaje: obtenerMensajeError(error) });
      }
    };

    void cargarCatalogo();

    return () => {
      controller.abort();
      if (controllerRef.current === controller) controllerRef.current = null;
    };
  }, [intento]);

  const reintentar = () => {
    setIntento(numero => numero + 1);
  };

  const cancelar = () => {
    controllerRef.current?.abort();
    setEstado({ estado: "error", mensaje: "La petición fue cancelada. Puedes reintentar la carga." });
  };

  const validarDatos = (valor: unknown) => {
    try {
      const heroes = validarCatalogo(valor);
      setEstado({ estado: "listo", datos: heroes });
    } catch (error: unknown) {
      setEstado({ estado: "error", mensaje: obtenerMensajeError(error) });
    }
  };

  return { estado, reintentar, cancelar, validarDatos };
}
