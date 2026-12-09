type Heroe = {
  id: number;
  nombre: string;
};

type EnlaceHeroeProps = {
  heroe: Heroe;
};

export function rutaHeroe(id: number): string {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("El ID del héroe debe ser un entero positivo");
  }

  return `/heroes/${id}`;
}

export function EnlaceHeroe({ heroe }: EnlaceHeroeProps) {
  return <a href={rutaHeroe(heroe.id)}>{heroe.nombre}</a>;
}
