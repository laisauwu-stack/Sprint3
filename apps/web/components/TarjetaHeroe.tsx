"use client";

import type { Heroe } from "../../../packages/dominio/tipos";
import { useEquipo } from "../context/equipo";
import { EnlaceHeroe } from "./EnlaceHeroe";
import styles from "./TarjetaHeroe.module.css";

type Props = {
  heroe: Heroe;
  seleccionada?: boolean;
};

export function TarjetaHeroe({ heroe, seleccionada }: Props) {
  const { ids, despachar } = useEquipo();
  const estaSeleccionada = seleccionada ?? ids.includes(heroe.id);

  return (
    <article
      className={`${styles.tarjeta} ${estaSeleccionada ? styles.seleccionada : ""}`}
      aria-label={`Héroe ${heroe.nombre}`}
    >
      {heroe.arte?.retrato && (
        <img src={heroe.arte.retrato} alt={`Retrato de ${heroe.nombre}`} />
      )}
      <div className={styles.cuerpo}>
        <p className={styles.rol}>{heroe.rol}</p>
        <h2 className={styles.nombre}>
          <EnlaceHeroe heroe={heroe} />
        </h2>
        <p>Coste: {heroe.coste}</p>
        <ul aria-label={`Estadísticas de ${heroe.nombre}`}>
          <li>Fuerza: {heroe.fuerza}</li>
          <li>Inteligencia: {heroe.inteligencia}</li>
          <li>Velocidad: {heroe.velocidad}</li>
        </ul>
        <button
          type="button"
          className="boton-primario"
          aria-pressed={estaSeleccionada}
          disabled={estaSeleccionada}
          onClick={() => despachar({ tipo: "añadir", id: heroe.id })}
        >
          {estaSeleccionada ? "En el equipo" : "Reclutar"}
        </button>
      </div>
    </article>
  );
}
