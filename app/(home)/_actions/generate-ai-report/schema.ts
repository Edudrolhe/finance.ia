import { z } from "zod";

export const generateAiReportSchema = z.object({
  month: z.string().refine((value) => value === "all" || /^\d{2}$/.test(value)),
  year: z.coerce
    .number()
    .optional()
    .default(() => new Date().getFullYear()),
});

export type GenerateAiReportSchema = z.infer<typeof generateAiReportSchema>;
