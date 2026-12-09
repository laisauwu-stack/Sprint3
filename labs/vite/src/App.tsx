import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { calcularPuntuacion } from "../../../packages/dominio/cargar";
import type { EtiquetaMision } from "../../../packages/dominio/etiqueta";
import { TarjetaHeroe } from "./TarjetaHeroe";
import { catalogoInvalido } from "./fixtures/catalogo-invalido";
import { useCatalogo } from "./useCatalogo";
import { useEquipo } from "./EquipoContext";

const API_URL = import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1";
const CATALOGO_URL = API_URL + "/catalogo";

type CatalogoProps = {
  ultimoReclutado?: Heroe;
};

function Catalogo({ ultimoReclutado }: CatalogoProps) {
  const { heroes, error, cargando, reintentar, validarDatos } = useCatalogo(CATALOGO_URL);
  const { reclutar } = useEquipo();
  const [busqueda, setBusqueda] = useState("");

  const probarFixtureInvalido = () => {
    validarDatos(catalogoInvalido);
  };

  const heroesFiltrados = filtrarHeroes(heroes, busqueda);

  if (cargando) {
    return (
      <section aria-label="Catálogo de héroes">
        <p role="status">Buscando héroes…</p>
      </section>
    );
  }

  if (error) {
    return (
      <section aria-label="Catálogo de héroes">
        <div role="alert">
          <p>{error}</p>
          <button type="button" onClick={reintentar}>Reintentar catálogo</button>
        </div>
        <button type="button" onClick={probarFixtureInvalido}>Probar fixture inválido</button>
      </section>
    );
  }

  return (
    <section aria-label="Catálogo de héroes">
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
      <section aria-label="Prueba de validación">
        <h2>Prueba de TypeScript y Zod</h2>
        <p>El fixture de demostración contiene un coste de texto en lugar de un número.</p>
        <button type="button" onClick={probarFixtureInvalido}>Probar fixture inválido</button>
      </section>
    </section>
  );
}

export function App() {
  const { equipo, retirar, vaciar } = useEquipo();
  const [etiquetaVisible, setEtiquetaVisible] = useState<EtiquetaMision | null>(null);
  const [mostrarCatalogo, setMostrarCatalogo] = useState(true);

  useEffect(() => {
    let activo = true;

    import("../../../packages/dominio/etiqueta").then(moduloEtiqueta => {
      if (activo) setEtiquetaVisible(moduloEtiqueta.etiquetaMision(null));
    });

    return () => {
      activo = false;
    };
  }, []);

  const ultimoReclutado: Heroe | undefined = equipo[equipo.length - 1];

  return (
    <main>
      <header>
        <p>RETO 04 / MI LABORATORIO</p>
        <h1>NEXO</h1>
        <p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p>
      </header>

      <button type="button" onClick={() => setMostrarCatalogo(visible => !visible)}>
        {mostrarCatalogo ? "Desmontar catálogo" : "Montar catálogo"}
      </button>

      {mostrarCatalogo && <Catalogo ultimoReclutado={ultimoReclutado} />}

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
    </main>
  );
}
