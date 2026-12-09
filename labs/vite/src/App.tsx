import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { esObjeto, type EstadoCarga } from "../../../packages/dominio/estado";
import { validarCatalogo } from "../../../packages/dominio/esquemas";
import { TarjetaHeroe } from "./TarjetaHeroe";
import { catalogoInvalido } from "./fixtures/catalogo-invalido";

export function App() {
  const [estado, setEstado] = useState<EstadoCarga<Heroe[]>>({ estado: "cargando" });
  const [heroeSeleccionado, setHeroeSeleccionado] = useState<Heroe | null>(null);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const cargarCatalogo = async () => {
      setEstado({ estado: "cargando" });
      try {
        const respuesta = await fetch((import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") + "/catalogo", { signal: controller.signal });
        if (!respuesta.ok) throw new Error("No pudimos cargar los héroes");
        const datos: unknown = await respuesta.json();
        setEstado({ estado: "listo", datos: validarCatalogo(datos) });
      } catch (error: unknown) {
        if (controller.signal.aborted) return;
        const mensaje = error instanceof Error
          ? error.message
          : esObjeto(error) && typeof error.message === "string"
            ? error.message
            : "Ocurrió un error inesperado";
        setEstado({ estado: "error", mensaje });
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
      const mensaje = error instanceof Error ? error.message : "El fixture no pasó la validación";
      setEstado({ estado: "error", mensaje });
    }
  };

  return <main>
    <header><p>RETO 04 / MI LABORATORIO</p><h1>NEXO</h1><p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p></header>
    {estado.estado === "cargando" ? <p role="status">Buscando héroes…</p> : estado.estado === "error" ? <div role="alert"><p>{estado.mensaje}</p><button onClick={() => setIntento(n => n + 1)}>Reintentar catálogo real</button></div> : <>
      <h2>{estado.datos.length} héroes disponibles</h2>
      {heroeSeleccionado && <p role="status">Héroe seleccionado: <strong>{heroeSeleccionado.nombre}</strong></p>}
      <div className="catalogo">{estado.datos.map(heroe => <TarjetaHeroe key={heroe.id} heroe={heroe} onReclutar={setHeroeSeleccionado} />)}</div>
      <section aria-label="Prueba de validación">
        <h2>Prueba de TypeScript y Zod</h2>
        <p>El fixture de demostración contiene un coste de texto en lugar de un número.</p>
        <button onClick={probarFixtureInvalido}>Probar fixture inválido</button>
      </section>
    </>}
  </main>;
}
