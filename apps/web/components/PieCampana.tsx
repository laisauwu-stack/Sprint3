import Image from "next/image";
import Link from "next/link";

export function PieCampana() {
  return (
    <footer className="pie-campana">
      <div className="pie-campana-imagen">
        <Image
          src="/imagen/guardianes.png"
          alt="Los guardianes de Ciudad Nexo reunidos como equipo"
          fill
          sizes="(max-width: 760px) 100vw, 52vw"
        />
      </div>
      <div className="pie-campana-contenido">
        <p className="kicker">Ciudad Nexo / Sector 07</p>
        <h2>
          El mañana necesita <em>un equipo.</em>
        </h2>
        <p>Elige a quienes harán la diferencia. Forma tu escuadrón y protege la ciudad.</p>
        <Link href="/catalogo" className="boton-primario">
          Conoce a los guardianes
        </Link>
      </div>
      <span className="pie-campana-marca" aria-hidden="true">NEXO</span>
    </footer>
  );
}
