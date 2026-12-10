export async function comprobarPublicacion(
  frontend: string,
  api: string
): Promise<{
  lista: boolean;
  frontend: number | null;
  api: number | null;
}> {
  const normalizarUrl = (url: string): string => url.replace(/\/+$/, "");

  const consultar = async (url: string): Promise<number | null> => {
    try {
      const respuesta = await fetch(url);
      return respuesta.status;
    } catch {
      return null;
    }
  };

  const urlFrontend = `${normalizarUrl(frontend)}/catalogo`;
  const urlApi = `${normalizarUrl(api)}/salud`;

  const [estadoFrontend, estadoApi] = await Promise.all([
    consultar(urlFrontend),
    consultar(urlApi),
  ]);

  return {
    lista: estadoFrontend === 200 && estadoApi === 200,
    frontend: estadoFrontend,
    api: estadoApi,
  };
}
