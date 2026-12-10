import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  cerrarSesion,
  iniciarSesion,
  obtenerUsuarioActual,
  registrarUsuario,
  type Sesion,
} from "../../../apps/web/lib/autenticacion";

type ModoAcceso = "login" | "registro";

function mensajeDeError(error: unknown) {
  return error instanceof Error ? error.message : "No fue posible completar la solicitud.";
}

export function AccesoNexo() {
  const [sesion, setSesion] = useState<Sesion | null>(null);
  const [abierto, setAbierto] = useState(false);
  const [modo, setModo] = useState<ModoAcceso>("login");
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    const token = sessionStorage.getItem("nexo_token");
    if (!token) return;
    let vigente = true;
    obtenerUsuarioActual(token)
      .then(usuarioActual => {
        if (vigente) setSesion({ token, expiraEn: "", usuario: usuarioActual });
      })
      .catch(() => sessionStorage.removeItem("nexo_token"));
    return () => { vigente = false; };
  }, []);

  useEffect(() => {
    if (!abierto) return;
    const cerrarConEscape = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setAbierto(false);
    };
    document.addEventListener("keydown", cerrarConEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", cerrarConEscape);
      document.body.style.overflow = "";
    };
  }, [abierto]);

  const cambiarModo = (nuevoModo: ModoAcceso) => {
    setModo(nuevoModo);
    setError("");
  };

  const enviar = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    setCargando(true);
    setError("");
    try {
      const credenciales = { usuario: usuario.trim(), clave };
      const nuevaSesion = modo === "registro"
        ? await registrarUsuario(credenciales)
        : await iniciarSesion(credenciales);
      if (!nuevaSesion?.token) throw new Error("La API no devolvió una sesión válida.");
      sessionStorage.setItem("nexo_token", nuevaSesion.token);
      setSesion(nuevaSesion);
      setAbierto(false);
      setClave("");
    } catch (fallo) {
      setError(mensajeDeError(fallo));
    } finally {
      setCargando(false);
    }
  };

  const salir = async () => {
    if (!sesion) return;
    setCargando(true);
    setError("");
    try {
      await cerrarSesion(sesion.token);
      sessionStorage.removeItem("nexo_token");
      setSesion(null);
    } catch (fallo) {
      setError(mensajeDeError(fallo));
      setAbierto(true);
    } finally {
      setCargando(false);
    }
  };

  return (
    <>
      {sesion ? (
        <div className="acceso-autenticado">
          <span>AGENTE / {sesion.usuario.usuario}</span>
          <button type="button" onClick={salir} disabled={cargando}>Cerrar sesión</button>
        </div>
      ) : (
        <button type="button" className="boton-acceso" onClick={() => { setModo("login"); setError(""); setAbierto(true); }}>
          Iniciar sesión <span>↗</span>
        </button>
      )}

      {abierto ? (
        <div className="modal-acceso-fondo" role="presentation" onMouseDown={evento => { if (evento.target === evento.currentTarget) setAbierto(false); }}>
          <section className="modal-acceso" role="dialog" aria-modal="true" aria-labelledby="titulo-acceso">
            <div className="modal-acceso-cabecera">
              <span>NEXO / IDENTIFICACIÓN</span>
              <button type="button" onClick={() => setAbierto(false)} aria-label="Cerrar acceso">×</button>
            </div>
            <p className="kicker">Central de operaciones</p>
            <h2 id="titulo-acceso">{modo === "login" ? "Bienvenido de nuevo." : "Únete a NEXO."}</h2>
            <p className="texto-acceso">{modo === "login" ? "Identifícate para continuar con tu escuadrón." : "Crea tus credenciales de agente para entrar a la red."}</p>
            <div className="pestanas-acceso" role="group" aria-label="Tipo de acceso">
              <button type="button" className={modo === "login" ? "pestana-activa" : ""} onClick={() => cambiarModo("login")}>Iniciar sesión</button>
              <button type="button" className={modo === "registro" ? "pestana-activa" : ""} onClick={() => cambiarModo("registro")}>Crear cuenta</button>
            </div>
            <form className="formulario-acceso" onSubmit={enviar}>
              <label>Nombre de agente<input name="usuario" value={usuario} onChange={evento => setUsuario(evento.target.value)} autoComplete="username" required /></label>
              <label>Contraseña<input name="clave" type="password" value={clave} onChange={evento => setClave(evento.target.value)} autoComplete={modo === "login" ? "current-password" : "new-password"} required /></label>
              {error ? <p className="error-acceso" role="alert">{error}</p> : null}
              <button className="boton-enviar-acceso" type="submit" disabled={cargando}>{cargando ? "Conectando…" : modo === "login" ? "Entrar a NEXO ↗" : "Crear cuenta ↗"}</button>
            </form>
            <p className="nota-acceso">Acceso seguro · Red de operaciones NEXO</p>
          </section>
        </div>
      ) : null}
    </>
  );
}
