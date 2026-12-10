"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { iniciarSesion, registrarUsuario } from "../lib/autenticacion";
import { useSesion } from "../context/sesion";

type Modo = "ingresar" | "registro";

export function FormularioAcceso() {
  const [modo, setModo] = useState<Modo>("ingresar");
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [confirmacion, setConfirmacion] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const { guardarSesion } = useSesion();
  const router = useRouter();

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setError("");

    if (modo === "registro" && clave !== confirmacion) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setCargando(true);
    try {
      const credenciales = { usuario: usuario.trim(), clave };
      const sesion = modo === "registro"
        ? await registrarUsuario(credenciales)
        : await iniciarSesion(credenciales);

      guardarSesion(sesion);
      router.replace("/");
      router.refresh();
    } catch (causa) {
      setError(causa instanceof Error ? causa.message : "No fue posible completar la solicitud.");
    } finally {
      setCargando(false);
    }
  }

  return (
    <section className="acceso-panel" aria-labelledby="titulo-acceso">
      <p className="kicker">Identidad NEXO</p>
      <h1 id="titulo-acceso">{modo === "ingresar" ? "Bienvenido de vuelta." : "Únete al equipo."}</h1>
      <p className="acceso-intro">
        {modo === "ingresar"
          ? "Ingresa a tu cuenta y continúa protegiendo Ciudad Nexo."
          : "Crea tu cuenta para formar tu escuadrón y comenzar tu misión."}
      </p>

      <div className="acceso-pestanas" role="group" aria-label="Tipo de acceso">
        <button type="button" className={modo === "ingresar" ? "activa" : ""} aria-pressed={modo === "ingresar"} onClick={() => { setModo("ingresar"); setError(""); }}>
          Ingresar
        </button>
        <button type="button" className={modo === "registro" ? "activa" : ""} aria-pressed={modo === "registro"} onClick={() => { setModo("registro"); setError(""); }}>
          Crear cuenta
        </button>
      </div>

      <form className="formulario-acceso" onSubmit={enviar}>
        <label htmlFor="usuario">Alias</label>
        <input
          id="usuario"
          name="usuario"
          type="text"
          autoComplete="username"
          placeholder="Tu nombre de agente"
          value={usuario}
          onChange={(evento) => setUsuario(evento.target.value)}
          required
          minLength={3}
        />

        <label htmlFor="clave">Contraseña</label>
        <input
          id="clave"
          name="clave"
          type="password"
          autoComplete={modo === "ingresar" ? "current-password" : "new-password"}
          placeholder="Tu contraseña"
          value={clave}
          onChange={(evento) => setClave(evento.target.value)}
          required
          minLength={6}
        />

        {modo === "registro" && (
          <>
            <label htmlFor="confirmacion">Confirmar contraseña</label>
            <input
              id="confirmacion"
              name="confirmacion"
              type="password"
              autoComplete="new-password"
              placeholder="Escribe de nuevo tu contraseña"
              value={confirmacion}
              onChange={(evento) => setConfirmacion(evento.target.value)}
              required
              minLength={6}
            />
          </>
        )}

        {error && <p className="acceso-error" role="alert">{error}</p>}

        <button className="boton-primario acceso-enviar" type="submit" disabled={cargando}>
          {cargando
            ? (modo === "ingresar" ? "Ingresando…" : "Creando cuenta…")
            : (modo === "ingresar" ? "Ingresar a NEXO" : "Crear cuenta")}
        </button>
      </form>

      <p className="acceso-alternativa">
        {modo === "ingresar" ? "¿Aún no tienes cuenta?" : "¿Ya tienes una cuenta?"}{" "}
        <button type="button" onClick={() => { setModo(modo === "ingresar" ? "registro" : "ingresar"); setError(""); }}>
          {modo === "ingresar" ? "Regístrate" : "Inicia sesión"}
        </button>
      </p>
      <Link className="acceso-volver" href="/">← Volver a Ciudad Nexo</Link>
    </section>
  );
}
