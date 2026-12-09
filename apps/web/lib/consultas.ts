const API_BASE = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";

export interface HeroeMision {
  id: number;
  nombre: string;
  rol: string;
}

export interface LugarMision {
  nombre: string;
}

export interface Mision {
  nombre: string;
  lugar: LugarMision;
  heroes: HeroeMision[];
}

export interface AsignarInput {
  equipoId: number;
  misionId: number;
}

export interface AsignacionEquipo {
  id: number;
  equipoId: number;
  misionId: number;
}

interface RespuestaGraphQL<T> {
  data?: T;
  errors?: Array<{
    message: string;
  }>;
}

async function ejecutarGraphQL<T>(
  query: string,
  variables: Record<string, unknown>,
  token?: string
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const respuesta = await fetch(`${API_BASE}/graphql`, {
    method: "POST",
    headers,
    body: JSON.stringify({ query, variables }),
  });

  let resultado: RespuestaGraphQL<T>;

  try {
    resultado = await respuesta.json();
  } catch {
    throw new Error(`Error HTTP ${respuesta.status}`);
  }

  if (!respuesta.ok) {
    throw new Error(
      resultado.errors?.[0]?.message ||
        `Error HTTP ${respuesta.status}`
    );
  }

  if (resultado.errors && resultado.errors.length > 0) {
    throw new Error(resultado.errors[0].message);
  }

  if (!resultado.data) {
    throw new Error("La respuesta de GraphQL no contiene datos");
  }

  return resultado.data;
}

export async function consultarMision(id: number): Promise<Mision> {
  const query = `
    query ConsultarMision($id: Int!) {
      mision(id: $id) {
        nombre
        lugar {
          nombre
        }
        heroes {
          id
          nombre
          rol
        }
      }
    }
  `;

  const data = await ejecutarGraphQL<{ mision: Mision | null }>(
    query,
    { id }
  );

  if (!data.mision) {
    throw new Error("No se encontró la misión");
  }

  return data.mision;
}

export async function asignarEquipo(
  token: string,
  input: AsignarInput
): Promise<AsignacionEquipo> {
  const query = `
    mutation AsignarEquipo($input: AsignarInput!) {
      asignarEquipo(input: $input) {
        id
        equipoId
        misionId
      }
    }
  `;

  const data = await ejecutarGraphQL<{
    asignarEquipo: AsignacionEquipo | null;
  }>(query, { input }, token);

  if (!data.asignarEquipo) {
    throw new Error("No se pudo asignar el equipo");
  }

  return data.asignarEquipo;
}
