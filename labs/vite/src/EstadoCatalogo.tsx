import type { Heroe } from "../../../packages/dominio/tipos";

type EstadoCatalogoProps = {
  estado: "cargando" | "error" | "listo";
  heroes: Heroe[];
  error: string;
  onReintentar: () => void;
  onSeleccionar: (id: number) => void;
};

export function EstadoCatalogo({
  estado,
  heroes,
  error,
  onReintentar,
  onSeleccionar
}: EstadoCatalogoProps) {
  if (estado === "cargando") {
    return <p role="status">Cargando...</p>;
  }

  if (estado === "error") {
    return (
      <div>
        <p role="alert">{error}</p>
        <button type="button" onClick={onReintentar}>
          Reintentar
        </button>
      </div>
    );
  }

  if (heroes.length === 0) {
    return <p>Sin héroes</p>;
  }

  return (
    <div>
      {heroes.map(heroe => (
        <button
          key={heroe.id}
          type="button"
          onClick={() => onSeleccionar(heroe.id)}
        >
          {heroe.nombre}
        </button>
      ))}
    </div>
  );
}
