import { useEffect, useMemo, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { calcularPuntuacion } from "../../../packages/dominio/cargar";
import type { EtiquetaMision } from "../../../packages/dominio/etiqueta";
import { TarjetaHeroe } from "./TarjetaHeroe";
import { catalogoInvalido } from "./fixtures/catalogo-invalido";
import { useCatalogo } from "./useCatalogo";
import { useEquipo } from "./EquipoContext";

type Mision = {
  id: number;
  nombre: string;
  objetivo: string;
  riesgo: string;
  presupuesto: number;
  potencia: number;
  roles: string[];
  imagen: number;
};

const misiones: Mision[] = [
  { id: 1, nombre: "Apagón en el puerto", objetivo: "Restablece la energía sin interrumpir la evacuación.", riesgo: "Moderado", presupuesto: 100, potencia: 180, roles: ["Vanguardia", "Control"], imagen: 0 },
  { id: 2, nombre: "Rescate en las alturas", objetivo: "Evacúa a los civiles y estabiliza la infraestructura.", riesgo: "Alto", presupuesto: 105, potencia: 195, roles: ["Control", "Soporte"], imagen: 1 },
  { id: 3, nombre: "La señal perdida", objetivo: "Localiza la fuente de la señal y recupera el enlace.", riesgo: "Crítico", presupuesto: 110, potencia: 210, roles: ["Soporte", "Vanguardia"], imagen: 2 },
  { id: 4, nombre: "Tormenta de plasma", objetivo: "Restablece la energía sin interrumpir la evacuación.", riesgo: "Moderado", presupuesto: 115, potencia: 225, roles: ["Vanguardia", "Control"], imagen: 3 },
  { id: 5, nombre: "El último convoy", objetivo: "Evacúa a los civiles y estabiliza la infraestructura.", riesgo: "Alto", presupuesto: 120, potencia: 240, roles: ["Control", "Soporte"], imagen: 4 },
  { id: 6, nombre: "Protocolo amanecer", objetivo: "Localiza la fuente de la señal y recupera el enlace.", riesgo: "Crítico", presupuesto: 125, potencia: 255, roles: ["Soporte", "Vanguardia"], imagen: 5 },
];

const API_URL = import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";
const CATALOGO_URL = API_URL.replace(/\/$/, "") + "/catalogo";
const roles = ["Todos", "Vanguardia", "Control", "Soporte"];

function normalizar(valor: string) {
  return valor.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();
}

type CatalogoProps = {
  mision: Mision;
  onVolver: () => void;
};

function TarjetaConEstadisticas({ heroe, seleccionado, onVerDetalle }: { heroe: Heroe; seleccionado: boolean; onVerDetalle: (heroe: Heroe) => void }) {
  const puntuacion = calcularPuntuacion(heroe);
  return (
    <div className={"tarjeta-arsenal " + (seleccionado ? "esta-seleccionada" : "")}>
      <TarjetaHeroe heroe={heroe} onReclutar={() => {}} /><button type="button" className="abrir-expediente-heroe" onClick={() => onVerDetalle(heroe)} aria-label={"Ver expediente de " + heroe.nombre} />
      <div className="estadisticas-heroe">
        <div className="estadistica-linea"><span>Fuerza</span><strong>{heroe.fuerza}</strong><i style={{ width: Math.min(100, heroe.fuerza) + "%" }} /></div>
        <div className="estadistica-linea"><span>Inteligencia</span><strong>{heroe.inteligencia}</strong><i style={{ width: Math.min(100, heroe.inteligencia) + "%" }} /></div>
        <div className="estadistica-linea"><span>Velocidad</span><strong>{heroe.velocidad}</strong><i style={{ width: Math.min(100, heroe.velocidad) + "%" }} /></div>
        <small>{puntuacion} puntos de potencia</small>
      </div>
    </div>
  );
}

function Catalogo({ mision, onVolver }: CatalogoProps) {
  const { heroes, error, cargando, reintentar, validarDatos } = useCatalogo(CATALOGO_URL);
  const { equipo, reclutar, retirar, vaciar } = useEquipo();
  const [busqueda, setBusqueda] = useState("");
  const [rolActivo, setRolActivo] = useState("Todos");
  const [orden, setOrden] = useState("nombre");
  const [soloPresupuesto, setSoloPresupuesto] = useState(true);
  const [aviso, setAviso] = useState("");
  const [escuadronConfirmado, setEscuadronConfirmado] = useState(false);
  const [heroeDetalle, setHeroeDetalle] = useState<Heroe | null>(null);

  const heroesFiltrados = useMemo(() => {
    let resultado = filtrarHeroes(heroes, busqueda);
    if (rolActivo !== "Todos") resultado = resultado.filter(heroe => normalizar(heroe.rol) === normalizar(rolActivo));
    if (soloPresupuesto) resultado = resultado.filter(heroe => heroe.coste <= mision.presupuesto);
    return [...resultado].sort((a, b) => orden === "coste" ? a.coste - b.coste : a.nombre.localeCompare(b.nombre, "es"));
  }, [heroes, busqueda, rolActivo, orden, soloPresupuesto, mision.presupuesto]);

  const coste = equipo.reduce((total, heroe) => total + heroe.coste, 0);
  const potencia = equipo.reduce((total, heroe) => total + calcularPuntuacion(heroe), 0);
  const rolesEquipo = [...new Set(equipo.map(heroe => normalizar(heroe.rol)))];
  const tieneRoles = mision.roles.every(rol => rolesEquipo.includes(normalizar(rol)));
  const formacionValida = equipo.length >= 2 && equipo.length <= 4 && coste <= mision.presupuesto && potencia >= mision.potencia && tieneRoles;
  const ultimoReclutado = equipo[equipo.length - 1];
  const heroeEnEquipo = heroeDetalle ? equipo.some(integrante => integrante.id === heroeDetalle.id) : false;

  useEffect(() => {
    if (!heroeDetalle) return;
    const cerrarConEscape = (evento: KeyboardEvent) => { if (evento.key === "Escape") setHeroeDetalle(null); };
    document.addEventListener("keydown", cerrarConEscape);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", cerrarConEscape); document.body.style.overflow = ""; };
  }, [heroeDetalle]);

  const intentarReclutar = (heroe: Heroe) => {
    if (equipo.some(integrante => integrante.id === heroe.id)) return;
    if (equipo.length >= 4) { setAviso("La formación admite máximo cuatro agentes."); return; }
    if (coste + heroe.coste > mision.presupuesto) { setAviso("Este agente supera el presupuesto disponible."); return; }
    reclutar(heroe);
    setEscuadronConfirmado(false);
    setAviso("");
  };

  const probarFixtureInvalido = () => validarDatos(catalogoInvalido);
  const retirarAgente = (id: number) => {
    retirar(id);
    setEscuadronConfirmado(false);
  };
  const vaciarEscuadron = () => {
    vaciar();
    setEscuadronConfirmado(false);
    setAviso("");
  };
  const enfocarArsenal = () => {
    document.getElementById("catalogo-agentes")?.scrollIntoView({ behavior: "smooth", block: "start" });
    document.querySelector<HTMLButtonElement>(".boton-reclutar-unidad:not(:disabled)")?.focus({ preventScroll: true });
  };
  const confirmarEscuadron = () => {
    if (!formacionValida) {
      setAviso("Aún faltan requisitos para confirmar esta formación.");
      return;
    }
    setAviso("");
    setEscuadronConfirmado(true);
  };

  return (
    <main className="vista-arsenal" id="arsenal">
      <div className="barra-vista">
        <button type="button" className="enlace-volver" onClick={onVolver}>← Volver a la campaña</button>
        <span className="contador-agentes">{heroes.length} / {heroes.length} agentes</span>
      </div>
      <section className="cuartel-operaciones" aria-label="Preparación visual del escuadrón">
        <div className="cuartel-intro">Recluta tus unidades. Equilibra los roles. Prepara la operación.</div>
        <div className="escenario-cuartel">
          <div className="cuartel-cabecera"><span>CUARTEL DE OPERACIONES</span><strong>{equipo.length}/4 unidades · {mision.riesgo}</strong></div>
          <div className="plazas-cuartel">
            {Array.from({ length: 4 }, (_, indice) => {
              const heroe = equipo[indice];
              return (
                <div className={"plaza-cuartel " + (heroe ? "plaza-ocupada" : "")} key={indice}>
                  {heroe ? (
                    <div className="unidad-cuartel">
                      {(heroe.arte?.cuerpoCompleto || heroe.arte?.retrato) ? <button type="button" className="abrir-ficha-heroe" onClick={() => setHeroeDetalle(heroe)} aria-label={"Abrir expediente de " + heroe.nombre}><span className="retrato-ficha-cuartel" role="img" aria-label={"Cuerpo completo de " + heroe.nombre} style={{ backgroundImage: "url(" + (heroe.arte.cuerpoCompleto || heroe.arte.retrato) + ")", backgroundSize: heroe.arte.columnas * 100 + "% " + heroe.arte.filas * 100 + "%", backgroundPosition: heroe.arte.columna / (heroe.arte.columnas - 1) * 100 + "% " + heroe.arte.fila / (heroe.arte.filas - 1) * 100 + "%" }} /></button> : <button type="button" className="abrir-ficha-heroe" onClick={() => setHeroeDetalle(heroe)} aria-label={"Abrir expediente de " + heroe.nombre}><span className="unidad-inicial">{heroe.nombre.slice(0, 1)}</span></button>}
                      <strong>{heroe.nombre}</strong>
                      <small>{heroe.rol}</small>
                      <button type="button" aria-label={"Retirar a " + heroe.nombre + " de la plaza " + (indice + 1)} onClick={() => retirarAgente(heroe.id)}>Retirar ×</button>
                    </div>
                  ) : (
                    <button type="button" className="reclutar-cuartel" onClick={enfocarArsenal}>
                      <span className="circulo-reclutar">＋</span>
                      <strong>Reclutar unidad</strong>
                    </button>
                  )}
                  <span className="etiqueta-plaza">Plaza {indice + 1}</span>
                  <span className="plataforma-plaza" aria-hidden="true" />
                </div>
              );
            })}
          </div>
          <p className="mensaje-cuartel">{equipo.length ? "Tu escuadrón está tomando forma. Sigue reclutando unidades en el arsenal inferior." : "Tu escuadrón comienza aquí. Recluta héroes en el arsenal inferior."}</p>
        </div>
      </section>
      <div className="encabezado-arsenal">
        <div><p className="kicker">02 / El escuadrón</p><h1>Arsenal de héroes</h1><p>Recluta tus unidades. Equilibra los roles. Prepara la operación.</p></div>
        <span className="estado-mision">Planificador de misión · En preparación</span>
      </div>
      {cargando ? <p className="mensaje-estado" role="status">Conectando con el arsenal…</p> : null}
      {error ? <div className="error-catalogo" role="alert"><p>No se pudo cargar el arsenal: {error}</p><button type="button" onClick={reintentar}>Reintentar catálogo</button></div> : null}
      {!cargando && !error ? (
        <div className="distribucion-arsenal">
          <section className="zona-heroes" id="catalogo-agentes" aria-label="Héroes disponibles">
            <div className="controles-catalogo">
              <label className="campo-busqueda">Buscar agente<input type="search" value={busqueda} onChange={evento => setBusqueda(evento.target.value)} placeholder="Buscar por nombre o poder…" /></label>
              <label className="campo-orden">Ordenar por<select value={orden} onChange={evento => setOrden(evento.target.value)}><option value="nombre">Nombre A–Z</option><option value="coste">Menor coste</option></select></label>
            </div>
            <div className="filtros-rol" aria-label="Filtrar por rol">{roles.map(rol => <button key={rol} type="button" className={rolActivo === rol ? "filtro-activo" : ""} aria-pressed={rolActivo === rol} onClick={() => setRolActivo(rol)}>{rol}</button>)}<label><input type="checkbox" checked={soloPresupuesto} onChange={evento => setSoloPresupuesto(evento.target.checked)} /> Dentro del presupuesto</label></div>
            {ultimoReclutado ? <p className="ultimo-reclutado" role="status">Último agente reclutado: <strong>{ultimoReclutado.nombre}</strong> · {calcularPuntuacion(ultimoReclutado)} puntos</p> : null}
            <p className="resultado-catalogo">{heroesFiltrados.length} agentes disponibles</p>
            {heroesFiltrados.length ? <div className="catalogo">{heroesFiltrados.map(heroe => <div className="tarjeta-contenedor" key={heroe.id}><TarjetaConEstadisticas heroe={heroe} seleccionado={equipo.some(integrante => integrante.id === heroe.id)} onVerDetalle={setHeroeDetalle} /><div className="acciones-tarjeta">{equipo.some(integrante => integrante.id === heroe.id) ? <button type="button" className="boton-reclutado" disabled>En el equipo</button> : <button type="button" className="boton-reclutar-unidad" onClick={() => intentarReclutar(heroe)}>+ Reclutar unidad</button>}</div></div>)}</div> : <p className="mensaje-estado" role="status">No hay agentes que coincidan con esos filtros.</p>}
            <details className="prueba-tecnica"><summary>Prueba de validación del catálogo</summary><p>Comprueba que el esquema rechaza un coste con formato incorrecto.</p><button type="button" onClick={probarFixtureInvalido}>Probar fixture inválido</button></details>
          </section>
          <aside className="panel-mision" aria-label="Planificador de misión">
            <div className="panel-etiqueta"><span>Planificador de misión</span><small>En preparación</small></div>
            <h2>{mision.nombre}</h2><p>{mision.objetivo}</p>
            <button className="enlace-requisitos" type="button" onClick={() => document.getElementById("requisitos-mision")?.scrollIntoView({ behavior: "smooth", block: "center" })}>Ver requisitos de esta misión ↗</button>
            <div className="resumen-mision"><span>2–4 héroes</span><span>Máx. {mision.presupuesto} cr.</span><span>Mín. {mision.potencia} pts.</span><p>Roles: {mision.roles.join(" + ")}</p></div>
            <div className="datos-operacion"><div><span>Riesgo</span><strong>{mision.riesgo}</strong></div><div><span>Potencia actual</span><strong>{potencia} pts.</strong></div></div>
            <section className="formacion-equipo" id="requisitos-mision">
              <div className="titulo-formacion"><h3>Preparación del escuadrón</h3><span>{equipo.length.toString().padStart(2, "0")} / 04</span></div>
              <p className="texto-formacion">Selecciona hasta cuatro agentes. Puedes retirarlos o sustituirlos antes de confirmar.</p>
              <div className="puestos-escuadron">
                {Array.from({ length: 4 }, (_, indice) => {
                  const heroe = equipo[indice];
                  return heroe ? (
                    <div className="puesto-escuadron ocupado" key={indice}>
                      <span className="numero-puesto">{String(indice + 1).padStart(2, "0")}</span>
                      {(heroe.arte?.cuerpoCompleto || heroe.arte?.retrato) ? <span className="arte-cuerpo-puesto" aria-hidden="true" style={{ backgroundImage: "url(" + (heroe.arte.cuerpoCompleto || heroe.arte.retrato) + ")", backgroundSize: heroe.arte.columnas * 100 + "% " + heroe.arte.filas * 100 + "%", backgroundPosition: heroe.arte.columna / (heroe.arte.columnas - 1) * 100 + "% " + heroe.arte.fila / (heroe.arte.filas - 1) * 100 + "%" }} /> : <span className="avatar-puesto">{heroe.nombre.slice(0, 1)}</span>}
                      <div><strong>{heroe.nombre}</strong><small>{heroe.rol} · {heroe.coste} cr.</small></div>
                      <button type="button" aria-label={"Retirar a " + heroe.nombre} onClick={() => retirarAgente(heroe.id)}>×</button>
                    </div>
                  ) : (
                    <button type="button" className="puesto-escuadron vacante" key={indice} onClick={enfocarArsenal}>
                      <span className="numero-puesto">{String(indice + 1).padStart(2, "0")}</span><span className="mas-puesto">＋</span><span><strong>Recluta un agente</strong><small>Elegir del arsenal</small></span>
                    </button>
                  );
                })}
              </div>
            </section>
            <div className="medidores-equipo">
              <div><span>Presupuesto disponible</span><strong>{coste} / {mision.presupuesto} cr.</strong><i><b className={coste <= mision.presupuesto ? "medidor-ok" : ""} style={{ width: Math.min(100, coste / mision.presupuesto * 100) + "%" }} /></i></div>
              <div><span>Potencia del escuadrón</span><strong>{potencia} / {mision.potencia} pts.</strong><i><b className={potencia >= mision.potencia ? "medidor-ok" : ""} style={{ width: Math.min(100, potencia / mision.potencia * 100) + "%" }} /></i></div>
            </div>
            <div className="lista-requisitos">
              <p className={equipo.length >= 2 && equipo.length <= 4 ? "requisito-cumplido" : ""}><span>{equipo.length >= 2 && equipo.length <= 4 ? "✓" : "○"}</span> Entre 2 y 4 agentes</p>
              <p className={coste <= mision.presupuesto ? "requisito-cumplido" : ""}><span>{coste <= mision.presupuesto ? "✓" : "○"}</span> Dentro del presupuesto</p>
              <p className={potencia >= mision.potencia ? "requisito-cumplido" : ""}><span>{potencia >= mision.potencia ? "✓" : "○"}</span> Potencia mínima alcanzada</p>
              <p className={tieneRoles ? "requisito-cumplido" : ""}><span>{tieneRoles ? "✓" : "○"}</span> Roles: {mision.roles.join(" + ")}</p>
            </div>
            {aviso ? <p className="aviso-equipo" role="alert">{aviso}</p> : null}
            {escuadronConfirmado ? (
              <div className="escuadron-listo" role="status"><strong>✓ Escuadrón confirmado</strong><span>{equipo.map(heroe => heroe.nombre).join(" · ")}</span><small>La formación cumple los requisitos de {mision.nombre}.</small><button type="button" onClick={() => setEscuadronConfirmado(false)}>Editar formación</button></div>
            ) : (
              <p className={"validacion-equipo " + (formacionValida ? "validacion-ok" : "")} role="status">{formacionValida ? "Todos los requisitos están cumplidos. Puedes confirmar tu escuadrón." : "Completa los requisitos para confirmar tu escuadrón."}</p>
            )}
            <div className="acciones-formacion"><button type="button" className="boton-vaciar" onClick={vaciarEscuadron} disabled={!equipo.length}>Vaciar formación</button><button type="button" className="boton-formar" disabled={!formacionValida || escuadronConfirmado} onClick={confirmarEscuadron}>{escuadronConfirmado ? "Escuadrón preparado ✓" : "Confirmar escuadrón ↗"}</button></div>
          </aside>
        </div>
      ) : null}
      {heroeDetalle ? (
        <div className="modal-heroe-fondo" role="presentation" onMouseDown={evento => { if (evento.target === evento.currentTarget) setHeroeDetalle(null); }}>
          <section className="modal-heroe" role="dialog" aria-modal="true" aria-labelledby="titulo-modal-heroe">
            <div className="modal-heroe-cabecera"><span>EXPEDIENTE / {heroeDetalle.rol}</span><button type="button" onClick={() => setHeroeDetalle(null)} aria-label="Cerrar expediente">Cerrar ×</button></div>
            <div className="modal-heroe-cuerpo">
              <div className="modal-heroe-arte">
                {heroeDetalle.arte ? <div className="modal-heroe-retrato" role="img" aria-label={"Cuerpo completo de " + heroeDetalle.nombre} style={{ backgroundImage: "url(" + (heroeDetalle.arte.cuerpoCompleto || heroeDetalle.arte.retrato) + ")", backgroundSize: heroeDetalle.arte.columnas * 100 + "% " + heroeDetalle.arte.filas * 100 + "%", backgroundPosition: heroeDetalle.arte.columna / (heroeDetalle.arte.columnas - 1) * 100 + "% " + heroeDetalle.arte.fila / (heroeDetalle.arte.filas - 1) * 100 + "%" }} /> : <div className="modal-heroe-sin-arte">{heroeDetalle.nombre.slice(0, 1)}</div>}
                <span>NEXO / {String(heroeDetalle.id).padStart(2, "0")}</span>
              </div>
              <div className="modal-heroe-info">
                <h2 id="titulo-modal-heroe">{heroeDetalle.nombre}</h2>
                <p className="modal-heroe-descripcion">{heroeDetalle.nombre} forma parte de NEXO como agente de {heroeDetalle.rol.toLowerCase()}. Sus habilidades aportan capacidades esenciales para las operaciones de Ciudad Nexo.</p>
                <div className="modal-heroe-metadatos"><span>Poder <b>{heroeDetalle.rol}</b></span><strong>{heroeDetalle.coste} créditos</strong></div>
                <div className="modal-heroe-estadisticas">
                  {([{ nombre: "Fuerza", valor: heroeDetalle.fuerza }, { nombre: "Inteligencia", valor: heroeDetalle.inteligencia }, { nombre: "Velocidad", valor: heroeDetalle.velocidad }] as const).map(stat => (
                    <div className="modal-heroe-stat" key={stat.nombre}><div><span>{stat.nombre}</span><strong>{stat.valor}<small> /100</small></strong></div><i><b style={{ width: Math.max(0, Math.min(100, stat.valor)) + "%" }} /></i></div>
                  ))}
                </div>
                <button type="button" className="modal-heroe-accion" onClick={() => { if (heroeEnEquipo) retirarAgente(heroeDetalle.id); else intentarReclutar(heroeDetalle); setHeroeDetalle(null); }}>{heroeEnEquipo ? "Retirar" : "Reclutar agente"}</button>
              </div>
            </div>
          </section>
        </div>
      ) : null}
    </main>
  );
}

export function App() {
  const [etiquetaVisible, setEtiquetaVisible] = useState<EtiquetaMision | null>(null);
  const [misionActiva, setMisionActiva] = useState<Mision>(misiones[0]);
  const [vista, setVista] = useState<"campana" | "arsenal">("campana");
  const [misionDetalle, setMisionDetalle] = useState<Mision | null>(null);

  useEffect(() => {
    let activo = true;
    import("../../../packages/dominio/etiqueta").then(moduloEtiqueta => {
      if (activo) setEtiquetaVisible(moduloEtiqueta.etiquetaMision(null));
    });
    return () => { activo = false; };
  }, []);

  useEffect(() => {
    if (!misionDetalle) return;
    const cerrarConEscape = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setMisionDetalle(null);
    };
    document.addEventListener("keydown", cerrarConEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", cerrarConEscape);
      document.body.style.overflow = "";
    };
  }, [misionDetalle]);

  const abrirMision = (mision: Mision) => setMisionDetalle(mision);

  const irAlArsenal = () => {
    if (misionDetalle) setMisionActiva(misionDetalle);
    setMisionDetalle(null);
    setVista("arsenal");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="sitio-nexo">
      <header className="navegacion">
        <a className="marca-nexo" href="#inicio" onClick={() => setVista("campana")}>NEXO<span>OPERATIONS NETWORK</span></a>
        <nav aria-label="Navegación principal"><button type="button" className={vista === "campana" ? "nav-activo" : ""} onClick={() => setVista("campana")}>Campaña</button><button type="button" className={vista === "arsenal" ? "nav-activo" : ""} onClick={() => setVista("arsenal")}>Sala de mando</button><a href="#reto">El reto ↗</a></nav>
        <span className="estado-central"><i /> Central en línea</span>
      </header>
      {vista === "campana" ? (
        <main className="campana" id="inicio">
          <section className="portada-nexo">
            <div className="portada-contenido"><p className="kicker">Ciudad Nexo / Sector 07</p><h1>El mañana necesita <em>un equipo.</em></h1><p>Elige a quienes harán la diferencia.<br />Forma tu escuadrón. Protege la ciudad.</p><button type="button" className="boton-principal" onClick={() => document.getElementById("misiones")?.scrollIntoView({ behavior: "smooth" })}>Elegir una misión <span>↗</span></button></div>
            <div className="portada-imagen" role="img" aria-label="Agentes de NEXO observan la ciudad desde las alturas" />
            <div className="portada-pie"><span>01 / Protocolo amanecer</span><span>18 agentes · 6 misiones</span></div>
          </section>
          <div className="frase-central"><span>Un universo original</span><strong>Distintos poderes. Un mismo propósito.</strong><span>Reto 04 / Frontend</span></div>
          <section className="seccion-misiones" id="misiones"><div className="titulo-seccion"><div><p className="kicker">01 / El objetivo</p><h2>La ciudad no espera.</h2></div><p>Conoce el objetivo y sus condiciones.<br />Abre una misión antes de reunir a tu equipo.</p></div>
            <div className="rejilla-misiones">{misiones.map((mision, indice) => <article className="tarjeta-mision" key={mision.id} role="button" tabIndex={0} aria-label={"Abrir briefing de " + mision.nombre} onClick={() => abrirMision(mision)} onKeyDown={evento => { if (evento.key === "Enter" || evento.key === " ") { evento.preventDefault(); abrirMision(mision); } }}><div className="imagen-mision" style={{ backgroundImage: "url(/ciudad-misiones.png)", backgroundSize: "cover", backgroundPosition: "center" }}><span className="riesgo">Riesgo {mision.riesgo.toLowerCase()}</span>{indice === 0 ? <span className="estado-plan">En planificación</span> : null}</div><div className="contenido-mision"><small>Operación {String(mision.id).padStart(2, "0")}</small><h3>{mision.nombre}</h3><p>{mision.objetivo}</p><div className="cifras-mision"><div><strong>2–4</strong><span>héroes</span></div><div><strong>{mision.presupuesto}</strong><span>créditos máx.</span></div><div><strong>{mision.potencia}</strong><span>potencia mín.</span></div></div><div className="roles-mision"><span>Necesita</span>{mision.roles.map(rol => <b key={rol}>{rol}</b>)}</div><button type="button" className="ver-briefing" onClick={() => abrirMision(mision)}>Ver briefing y requisitos <span>↗</span></button></div></article>)}</div>
          </section>
          <footer className="pie-nexo" id="reto"><div className="pie-nexo-imagen"><img src="/guardianes.png" alt="Equipo de guardianes de Ciudad Nexo" /></div><div className="pie-nexo-mensaje"><p className="kicker">Ciudad Nexo / Sector 07</p><h2>El mañana necesita <em>un equipo.</em></h2><p>Elige a quienes harán la diferencia. Forma tu escuadrón y protege la ciudad.</p><button type="button" onClick={() => setVista("arsenal")}>Explorar API ↗</button></div><strong className="pie-nexo-marca">NEXO</strong></footer>
        </main>
      ) : <Catalogo mision={misionActiva} onVolver={() => setVista("campana")} />}
      {misionDetalle ? (
        <div className="modal-mision-fondo" role="presentation" onMouseDown={evento => { if (evento.target === evento.currentTarget) setMisionDetalle(null); }}>
          <section className="modal-mision" role="dialog" aria-modal="true" aria-labelledby="titulo-modal-mision">
            <div className="modal-mision-portada" style={{ backgroundImage: "linear-gradient(180deg, #07151222 10%, #071512e8 100%), url(/misiones.jpg)", backgroundSize: "cover, 300% 200%", backgroundPosition: "center, " + ((misionDetalle.imagen % 3) * 50) + "% " + (Math.floor(misionDetalle.imagen / 3) * 100) + "%" }}>
              <span className="modal-expediente">Expediente de misión / {String(misionDetalle.id).padStart(2, "0")}</span>
              <button type="button" className="modal-cerrar" onClick={() => setMisionDetalle(null)} aria-label="Cerrar detalle de misión">Cerrar ×</button>
              <div className="modal-titulo"><h2 id="titulo-modal-mision">{misionDetalle.nombre}</h2><p>Riesgo {misionDetalle.riesgo.toLowerCase()} · Ciudad Nexo</p></div>
            </div>
            <div className="modal-mision-contenido">
              <div className="modal-objetivo"><span>Tu objetivo</span><div><h3>{misionDetalle.objetivo}</h3><p>Tu tarea es preparar un equipo que pueda atender esta operación. La misión queda lista cuando cumplas las cuatro condiciones.</p></div></div>
              <div className="modal-condiciones">
                <p className="kicker">Briefing operativo</p><h3>Condiciones para completar la misión</h3>
                <div className="modal-metricas">
                  <div><span>Integrantes</span><strong>2–4 <small>héroes</small></strong><p>Sin repetir personajes</p></div>
                  <div><span>Presupuesto máximo</span><strong>{misionDetalle.presupuesto} <small>créditos</small></strong><p>Suma del coste del equipo</p></div>
                  <div><span>Potencia mínima</span><strong>{misionDetalle.potencia} <small>puntos</small></strong><p>Potencia combinada</p></div>
                </div>
                <div className="modal-roles"><div><strong>Roles obligatorios</strong><p>Incluye al menos un héroe de cada rol.</p></div><div>{misionDetalle.roles.map(rol => <b key={rol}>{rol}</b>)}</div></div>
                <details className="modal-ayuda"><summary>¿Cómo se calcula la potencia?</summary><p>La potencia del equipo se calcula sumando la puntuación de cada héroe reclutado.</p></details>
                <div className="modal-pasos"><span>① Elige de 2 a 4 héroes</span><span>② Ajusta coste y roles</span><span>③ Valida tu formación</span></div>
              </div>
            </div>
            <div className="modal-pie"><span>Puedes cambiar los integrantes mientras preparas la misión.</span><button type="button" onClick={irAlArsenal}>Formar equipo para esta misión <b>›</b></button></div>
          </section>
        </div>
      ) : null}
      {etiquetaVisible !== null ? <span className="etiqueta-tecnica" aria-label="Estado del módulo">{etiquetaVisible.nombre} · {etiquetaVisible.presupuesto} créditos</span> : null}
    </div>
  );
}