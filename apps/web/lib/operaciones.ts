const API_BASE = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";

type DatosRecurso = Record<string, unknown>;

async function manejarRespuesta<T>(respuesta: Response): Promise<T> {
  if (!respuesta.ok) {
    let datos: any = null;

    try {
      datos = await respuesta.json();
    } catch {
      datos = null;
    }

    throw Object.assign(
      new Error(
        datos?.error?.mensaje || `Error HTTP ${respuesta.status}`
      ),
      { status: respuesta.status }
    );
  }

  if (respuesta.status === 204) {
    return undefined as T;
  }

  return respuesta.json();
}

function opcionesPrivadas(token: string): HeadersInit {
  return {
    Authorization: `Bearer ${token}`,
  };
}

function opcionesJson(
  token: string,
  datos: DatosRecurso,
  metodo: "POST" | "PUT" | "PATCH"
): RequestInit {
  return {
    method: metodo,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  };
}

// EQUIPOS

export async function listarEquipos(token: string) {
  const respuesta = await fetch(`${API_BASE}/equipos`, {
    method: "GET",
    headers: opcionesPrivadas(token),
    cache: "no-store",
  });

  return manejarRespuesta<DatosRecurso[]>(respuesta);
}

export async function obtenerEquipo(token: string, id: number) {
  const respuesta = await fetch(`${API_BASE}/equipos/${id}`, {
    method: "GET",
    headers: opcionesPrivadas(token),
    cache: "no-store",
  });

  return manejarRespuesta<DatosRecurso>(respuesta);
}

export async function crearEquipo(
  token: string,
  datos: DatosRecurso
) {
  const respuesta = await fetch(
    `${API_BASE}/equipos`,
    opcionesJson(token, datos, "POST")
  );

  return manejarRespuesta<DatosRecurso>(respuesta);
}

export async function reemplazarEquipo(
  token: string,
  id: number,
  datos: DatosRecurso
) {
  const respuesta = await fetch(
    `${API_BASE}/equipos/${id}`,
    opcionesJson(token, datos, "PUT")
  );

  return manejarRespuesta<DatosRecurso>(respuesta);
}

export async function actualizarEquipo(
  token: string,
  id: number,
  datos: DatosRecurso
) {
  const respuesta = await fetch(
    `${API_BASE}/equipos/${id}`,
    opcionesJson(token, datos, "PATCH")
  );

  return manejarRespuesta<DatosRecurso>(respuesta);
}

export async function eliminarEquipo(token: string, id: number) {
  const respuesta = await fetch(`${API_BASE}/equipos/${id}`, {
    method: "DELETE",
    headers: opcionesPrivadas(token),
  });

  if (!respuesta.ok) {
    await manejarRespuesta<undefined>(respuesta);
  }

  return undefined;
}

// ASIGNACIONES

export async function listarAsignaciones(token: string) {
  const respuesta = await fetch(`${API_BASE}/asignaciones`, {
    method: "GET",
    headers: opcionesPrivadas(token),
    cache: "no-store",
  });

  return manejarRespuesta<DatosRecurso[]>(respuesta);
}

export async function obtenerAsignacion(token: string, id: number) {
  const respuesta = await fetch(`${API_BASE}/asignaciones/${id}`, {
    method: "GET",
    headers: opcionesPrivadas(token),
    cache: "no-store",
  });

  return manejarRespuesta<DatosRecurso>(respuesta);
}

export async function crearAsignacion(
  token: string,
  datos: DatosRecurso
) {
  const respuesta = await fetch(
    `${API_BASE}/asignaciones`,
    opcionesJson(token, datos, "POST")
  );

  return manejarRespuesta<DatosRecurso>(respuesta);
}

export async function reemplazarAsignacion(
  token: string,
  id: number,
  datos: DatosRecurso
) {
  const respuesta = await fetch(
    `${API_BASE}/asignaciones/${id}`,
    opcionesJson(token, datos, "PUT")
  );

  return manejarRespuesta<DatosRecurso>(respuesta);
}

export async function actualizarAsignacion(
  token: string,
  id: number,
  datos: DatosRecurso
) {
  const respuesta = await fetch(
    `${API_BASE}/asignaciones/${id}`,
    opcionesJson(token, datos, "PATCH")
  );

  return manejarRespuesta<DatosRecurso>(respuesta);
}

export async function eliminarAsignacion(token: string, id: number) {
  const respuesta = await fetch(`${API_BASE}/asignaciones/${id}`, {
    method: "DELETE",
    headers: opcionesPrivadas(token),
  });

  if (!respuesta.ok) {
    await manejarRespuesta<undefined>(respuesta);
  }

  return undefined;
}
