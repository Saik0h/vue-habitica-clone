import * as z from "zod";

export const dailySchema = z.object({
  title: z.string().trim().min(1, "Titulo obrigatorio"),
  notes: z
    .string()
    .trim()
    .nullish()
    .transform((value) => value || ""),
});

export type DailyInput = z.infer<typeof dailySchema>;
