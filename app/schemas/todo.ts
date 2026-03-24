import * as z from "zod";

export const todoSchema = z.object({
  title: z.string().trim().min(1, "Titulo obrigatorio"),
  notes: z
    .string()
    .trim()
    .optional()
    .transform((value) => value || ""),
});

export type TodoInput = z.infer<typeof todoSchema>;
