import type { Heroe } from "./tipos";

export const calcularPuntuacion = (
  heroe: Pick<Heroe, "fuerza" | "inteligencia" | "velocidad">
): number => {
  return heroe.fuerza + heroe.inteligencia + heroe.velocidad;
};

export const cargarJSON = async <T>(
  url: string,
  signal?: AbortSignal
): Promise<T> => {
  const respuesta = await fetch(url, { signal });

  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status}: ${respuesta.statusText || "No se pudo cargar el recurso"}`);
  }

  return await respuesta.json() as T;
};

export const cargarJson = cargarJSON;

export const cargarEnParalelo = async <T extends readonly unknown[]>(
  ...peticiones: { [K in keyof T]: Promise<T[K]> }
): Promise<T> => {
  return await Promise.all(peticiones) as T;
};

export default cargarJSON;
