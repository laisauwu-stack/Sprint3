const API_BASE = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";

async function manejarRespuesta(respuesta: Response) {
  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw Object.assign(
      new Error(
        datos?.error?.mensaje || `Error HTTP ${respuesta.status}`
      ),
      { status: respuesta.status }
    );
  }

  return datos;
}

export async function obtenerHeroes(pagina: number) {
  const respuesta = await fetch(
    `${API_BASE}/heroes?pagina=${pagina}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

  return manejarRespuesta(respuesta);
}

export async function obtenerHeroe(id: number) {
  const respuesta = await fetch(
    `${API_BASE}/heroes/${id}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

  return manejarRespuesta(respuesta);
}

export async function crearEquipo(
  token: string,
  datos: {
    nombre: string;
    integrantes: number[];
  }
) {
  const respuesta = await fetch(`${API_BASE}/equipos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(datos),
  });

  return manejarRespuesta(respuesta);
}
