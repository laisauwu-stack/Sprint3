const API_BASE = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";

export interface Credenciales {
  usuario: string;
  clave: string;
}

export interface Usuario {
  id?: number;
  usuario: string;
  rol?: "operador" | "coordinador";
  [campo: string]: unknown;
}

export interface Sesion {
  token: string;
  expiraEn: string;
  usuario: Usuario;
}

async function manejarError(respuesta: Response): Promise<never> {
  let datos: any = null;
  try {
    datos = await respuesta.json();
  } catch {
    datos = null;
  }

  throw Object.assign(
    new Error(
      datos?.error?.mensaje ||
        datos?.mensaje ||
        `Error HTTP ${respuesta.status}`
    ),
    { status: respuesta.status }
  );
}

async function manejarRespuesta<T>(respuesta: Response): Promise<T> {
  if (!respuesta.ok) return manejarError(respuesta);
  if (respuesta.status === 204) return undefined as T;
  return respuesta.json();
}

export async function registrarUsuario(datos: Credenciales): Promise<Sesion> {
  const respuesta = await fetch(`${API_BASE}/auth/registro`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });

  return manejarRespuesta<Sesion>(respuesta);
}

export async function iniciarSesion(datos: Credenciales): Promise<Sesion> {
  const respuesta = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });

  return manejarRespuesta<Sesion>(respuesta);
}

export async function obtenerUsuarioActual(token: string): Promise<Usuario> {
  const respuesta = await fetch(`${API_BASE}/auth/me`, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  return manejarRespuesta<Usuario>(respuesta);
}

export async function cerrarSesion(token: string): Promise<void> {
  const respuesta = await fetch(`${API_BASE}/auth/logout`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!respuesta.ok) await manejarError(respuesta);
}
