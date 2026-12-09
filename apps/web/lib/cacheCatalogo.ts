export function crearCacheCatalogo<T>(cargar: () => Promise<T>) {
  let cache: T | undefined;
  let hayCache = false;
  let peticionPendiente: Promise<T> | null = null;
  let version = 0;

  function obtener(): Promise<T> {
    if (hayCache) {
      return Promise.resolve(cache as T);
    }

    if (peticionPendiente) {
      return peticionPendiente;
    }

    const versionActual = version;

    const peticion = cargar()
      .then((resultado) => {
        if (versionActual === version) {
          cache = resultado;
          hayCache = true;
        }

        return resultado;
      })
      .finally(() => {
        if (
          versionActual === version &&
          peticionPendiente === peticion
        ) {
          peticionPendiente = null;
        }
      });

    peticionPendiente = peticion;

    return peticion;
  }

  function invalidar(): void {
    version++;
    cache = undefined;
    hayCache = false;
    peticionPendiente = null;
  }

  return { obtener, invalidar };
}
