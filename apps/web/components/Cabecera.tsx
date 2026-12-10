"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useSesion } from "../context/sesion";
import { cerrarSesion } from "../lib/autenticacion";

const enlaces = [
  { href: "/", texto: "Campaña" },
  { href: "/catalogo", texto: "Catálogo" },
  { href: "/equipos", texto: "Mis equipos" },
];

export function Cabecera() {
  const ruta = usePathname();
  const router = useRouter();
  const { sesion, limpiarSesion } = useSesion();
  const [error, setError] = useState("");
  const [saliendo, setSaliendo] = useState(false);
  const actual = (href: string) => (ruta === href ? "page" : undefined);

  async function salir() {
    if (!sesion) return;
    setError("");
    setSaliendo(true);
    try {
      await cerrarSesion(sesion.token);
      limpiarSesion();
      router.replace("/");
      router.refresh();
    } catch (causa) {
      setError(causa instanceof Error ? causa.message : "No fue posible cerrar sesión.");
    } finally {
      setSaliendo(false);
    }
  }

  return (
    <header className="cabecera-app">
      <Link href="/" className="marca">NEXO</Link>
      <nav aria-label="Principal">
        {enlaces.map((enlace) => (
          <Link key={enlace.href} href={enlace.href} aria-current={actual(enlace.href)}>
            {enlace.texto}
          </Link>
        ))}
        {sesion?.usuario.rol === "coordinador" && (
          <Link href="/coordinacion" aria-current={actual("/coordinacion")}>Coordinación</Link>
        )}
      </nav>
      {sesion ? (
        <div className="sesion-app">
          <span>{sesion.usuario.usuario}</span>
          <button type="button" className="boton-primario" onClick={salir} disabled={saliendo}>
            {saliendo ? "Saliendo…" : "Salir"}
          </button>
          {error && <span className="cabecera-error" role="alert">{error}</span>}
        </div>
      ) : (
        <Link href="/ingresar" className="boton-primario">Ingresar</Link>
      )}
    </header>
  );
}
