import { z } from "zod";

export const explainCodeSchema = z.object({
  code: z.string(),
  language: z.string(),
});
