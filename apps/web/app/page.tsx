import Image from "next/image";
import Link from "next/link";
import { Pendiente } from "../components/Pendiente";

// Portada de la campaña NEXO. Las imágenes se sirven desde public/imagenes.
export default function Campana() {
  return (
    <main className="pagina pagina-campana">
      <section className="portada-hero" aria-labelledby="titulo-portada">
        <Image
          src="/imagenes/ciudad-misiones.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="portada-hero__imagen"
        />
        <div className="portada-hero__contenido">
          <p className="kicker">Ciudad Nexo / Sector 07</p>
          <h1 id="titulo-portada">
            El mañana necesita <em>un equipo.</em>
          </h1>
          <p className="portada-hero__descripcion">
            Elige a quienes harán frente a los desafíos que amenazan Ciudad Nexo.
            Forma tu escuadrón y prepárate para cada misión.
          </p>
          <Link className="boton-primario" href="/formacion/1">
            Comenzar misión
          </Link>
        </div>
      </section>

      <section className="seccion-misiones" aria-labelledby="titulo-misiones">
        <div className="misiones-intro">
          <div className="misiones-intro__imagen">
            <Image
              src="/imagenes/guardianes.png"
              alt="Guardianes de Ciudad Nexo"
              width={1200}
              height={900}
              sizes="(max-width: 800px) 100vw, 44vw"
            />
          </div>
          <div className="misiones-intro__texto">
            <p className="kicker">Protocolo de selección</p>
            <h2 id="titulo-misiones">Cada misión necesita a sus guardianes.</h2>
            <p>
              Conoce los desafíos, revisa sus objetivos y reúne a los héroes con
              las habilidades necesarias para proteger la ciudad.
            </p>
          </div>
        </div>

        <Pendiente pasos={[16, 7, 5]} titulo="Tarjetas de misión">
          Carga las misiones en el servidor con cargarCatalogoServidor(API_NEXO)
          (paso 16) y muestra una tarjeta por misión: nombre, presupuesto,
          objetivo y roles requeridos (pasos 5 y 7). Cada tarjeta enlaza a
          /formacion/[id]. Agrega app/loading.tsx y app/error.tsx con reintento.
        </Pendiente>
        <p>
          Mientras tanto puedes navegar a la{" "}
          <Link href="/formacion/1">formación de la misión 1</Link>.
        </p>
      </section>
    </main>
  );
}
