import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { esObjeto, type EstadoCarga } from "../../../packages/dominio/estado";
import { validarCatalogo } from "../../../packages/dominio/esquemas";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import type { EtiquetaMision } from "../../../packages/dominio/etiqueta";
import { TarjetaHeroe } from "./TarjetaHeroe";
import { catalogoInvalido } from "./fixtures/catalogo-invalido";

function obtenerMensajeError(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (esObjeto(error) && typeof error.message === "string") return error.message;
  return "Ocurrió un error inesperado";
}

export function App() {
  const [estado, setEstado] = useState<EstadoCarga<Heroe[]>>({ estado: "cargando" });
  const [heroeSeleccionado, setHeroeSeleccionado] = useState<Heroe | null>(null);
  const [busqueda, setBusqueda] = useState("");
  const [intento, setIntento] = useState(0);
  const [etiquetaVisible, setEtiquetaVisible] = useState<EtiquetaMision | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const cargarCatalogo = async () => {
      setEstado({ estado: "cargando" });

      try {
        const baseUrl = import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1";
        const respuesta = await fetch(baseUrl + "/catalogo", { signal: controller.signal });

        if (!respuesta.ok) throw new Error("No pudimos cargar los héroes");

        const datos: unknown = await respuesta.json();
        const heroes = validarCatalogo(datos);

        setEstado({ estado: "listo", datos: heroes });
      } catch (error: unknown) {
        if (controller.signal.aborted) return;
        setEstado({ estado: "error", mensaje: obtenerMensajeError(error) });
      }
    };

    void cargarCatalogo();
    return () => controller.abort();
  }, [intento]);

  const probarFixtureInvalido = () => {
    try {
      const heroes = validarCatalogo(catalogoInvalido);
      setEstado({ estado: "listo", datos: heroes });
    } catch (error: unknown) {
      setEstado({ estado: "error", mensaje: obtenerMensajeError(error) });
    }
  };

  const cargarEtiquetaMision = async () => {
    const modulo = await import("../../../packages/dominio/etiqueta");
    setEtiquetaVisible(modulo.etiquetaMision(null));
  };

  const heroesFiltrados = estado.estado === "listo"
    ? filtrarHeroes(estado.datos, busqueda)
    : [];

  return (
    <main>
      <header>
        <p>RETO 04 / MI LABORATORIO</p>
        <h1>NEXO</h1>
        <p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p>
      </header>

      {estado.estado === "cargando" && <p role="status">Buscando héroes…</p>}

      {estado.estado === "error" && (
        <div role="alert">
          <p>{estado.mensaje}</p>
          <button onClick={() => setIntento(numero => numero + 1)}>Reintentar catálogo real</button>
        </div>
      )}

      {estado.estado === "listo" && (
        <>
          <h2>{heroesFiltrados.length} héroes encontrados</h2>
          <label htmlFor="buscar-heroe">Buscar héroe por nombre</label>
          <input
            id="buscar-heroe"
            type="search"
            value={busqueda}
            onChange={evento => setBusqueda(evento.target.value)}
            placeholder="Ej. BRUMA"
          />
          {heroeSeleccionado && (
            <p role="status">
              Héroe seleccionado: <strong>{heroeSeleccionado.nombre}</strong>
            </p>
          )}
          {heroesFiltrados.length > 0 ? (
            <div className="catalogo">
              {heroesFiltrados.map(heroe => (
                <TarjetaHeroe key={heroe.id} heroe={heroe} onReclutar={setHeroeSeleccionado} />
              ))}
            </div>
          ) : (
            <p role="status">No se encontraron héroes con ese nombre.</p>
          )}
        </>
      )}

      <section aria-label="Etiqueta de misión">
        <h2>Prueba de módulos ES y carga dinámica</h2>
        <button onClick={() => void cargarEtiquetaMision()}>Cargar etiqueta de misión</button>
        {etiquetaVisible !== null && (
          <pre role="status">{JSON.stringify(etiquetaVisible)}</pre>
        )}
      </section>

      <section aria-label="Prueba de validación">
        <h2>Prueba de TypeScript y Zod</h2>
        <p>El fixture de demostración contiene un coste de texto en lugar de un número.</p>
        <button onClick={probarFixtureInvalido}>Probar fixture inválido</button>
      </section>
    </main>
  );
}
