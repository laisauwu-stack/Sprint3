import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { calcularPuntuacion } from "../../../packages/dominio/cargar";
import type { EtiquetaMision } from "../../../packages/dominio/etiqueta";
import { TarjetaHeroe } from "./TarjetaHeroe";
import { catalogoInvalido } from "./fixtures/catalogo-invalido";
import { useCatalogo } from "./useCatalogo";
import { useEquipo } from "./EquipoContext";

export function App() {
  const { estado, reintentar, cancelar, validarDatos } = useCatalogo();
  const { equipo, reclutar, retirar, vaciar } = useEquipo();
  const [busqueda, setBusqueda] = useState("");
  const [etiquetaVisible, setEtiquetaVisible] = useState<EtiquetaMision | null>(null);

  useEffect(() => {
    let activo = true;

    import("../../../packages/dominio/etiqueta").then(moduloEtiqueta => {
      if (activo) setEtiquetaVisible(moduloEtiqueta.etiquetaMision(null));
    });

    return () => {
      activo = false;
    };
  }, []);

  const probarFixtureInvalido = () => {
    validarDatos(catalogoInvalido);
  };

  const heroesFiltrados = estado.estado === "listo"
    ? filtrarHeroes(estado.datos, busqueda)
    : [];

  const ultimoReclutado: Heroe | undefined = equipo[equipo.length - 1];

  return (
    <main>
      <header>
        <p>RETO 04 / MI LABORATORIO</p>
        <h1>NEXO</h1>
        <p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p>
      </header>

      {estado.estado === "cargando" && (
        <div>
          <p role="status">Buscando héroes…</p>
          <button onClick={cancelar}>Cancelar petición</button>
        </div>
      )}

      {estado.estado === "error" && (
        <div role="alert">
          <p>{estado.mensaje}</p>
          <button onClick={reintentar}>Reintentar catálogo real</button>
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
          {ultimoReclutado && (
            <section aria-label="Puntuación del héroe seleccionado">
              <p role="status">
                Último héroe reclutado: <strong>{ultimoReclutado.nombre}</strong>
              </p>
              <p>Puntuación: {calcularPuntuacion(ultimoReclutado)}</p>
            </section>
          )}
          {heroesFiltrados.length > 0 ? (
            <div className="catalogo">
              {heroesFiltrados.map(heroe => (
                <TarjetaHeroe key={heroe.id} heroe={heroe} onReclutar={reclutar} />
              ))}
            </div>
          ) : (
            <p role="status">No se encontraron héroes con ese nombre.</p>
          )}
        </>
      )}

      <section aria-label="Equipo reclutado">
        <h2>Mi equipo ({equipo.length})</h2>
        {equipo.length > 0 ? (
          <>
            <ul>
              {equipo.map(heroe => (
                <li key={heroe.id}>
                  {heroe.nombre} — {heroe.rol}
                  <button type="button" onClick={() => retirar(heroe.id)}>Retirar</button>
                </li>
              ))}
            </ul>
            <button type="button" onClick={vaciar}>Vaciar equipo</button>
          </>
        ) : (
          <p>Aún no has reclutado héroes.</p>
        )}
      </section>

      <section aria-label="Etiqueta de misión">
        <h2>Prueba de módulos ES y carga dinámica</h2>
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
