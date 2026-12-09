import { z } from "zod";

export const equipoSchema = z.object({
  nombre: z.string().trim().min(3).max(60),
  integrantes: z
    .array(z.number().int().positive())
    .min(2)
    .max(4)
    .refine(
      (integrantes) => new Set(integrantes).size === integrantes.length,
      { message: "Los integrantes no pueden repetirse" }
    ),
});

export function leerFormulario(form: FormData) {
  const datos = {
    nombre: String(form.get("nombre") ?? ""),
    integrantes: form.getAll("integrantes").map((id) => Number(id)),
  };

  return equipoSchema.safeParse(datos);
}
