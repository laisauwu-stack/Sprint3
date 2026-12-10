import { z } from "zod";
import type { Heroe } from "./tipos";

const ArteSchema = z.object({
  retrato: z.string().url(),
  cuerpoCompleto: z.string().url().optional(),
  columna: z.number().int().nonnegative(),
  fila: z.number().int().nonnegative(),
  columnas: z.number().int().positive(),
  filas: z.number().int().positive()
}).refine(arte => arte.columna < arte.columnas && arte.fila < arte.filas, {
  message: "La posición del arte está fuera de la cuadrícula"
});

export const HeroeSchema = z.object({
  id: z.number().int().positive(),
  nombre: z.string().trim().min(1),
  rol: z.string().trim().min(1),
  coste: z.number().finite().nonnegative(),
  fuerza: z.number().finite().nonnegative(),
  inteligencia: z.number().finite().nonnegative(),
  velocidad: z.number().finite().nonnegative(),
  arte: ArteSchema.optional()
});

export const CatalogoSchema = z.object({
  heroes: z.array(HeroeSchema).min(1)
});

export function validarCatalogo(valor: unknown): Heroe[] {
  const resultado = CatalogoSchema.safeParse(valor);
  if (!resultado.success) {
    const detalle = resultado.error.issues
      .map(issue => `${issue.path.join(".") || "catálogo"}: ${issue.message}`)
      .join("; ");
    throw new Error("El catálogo recibido no es válido: " + detalle);
  }
  return resultado.data.heroes;
}
