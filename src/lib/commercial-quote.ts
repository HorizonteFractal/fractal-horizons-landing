import { z } from "zod";

export const QUOTE_MODELS = ["Site Essencial", "Site Profissional"] as const;
export type QuoteModel = (typeof QUOTE_MODELS)[number];

const singleLine = /^[^\p{Cc}\p{Zl}\p{Zp}<>]+$/u;
const email = z.string().email();
const cleanText = (max: number) => z.string().max(max, `Use até ${max} caracteres.`)
  .transform((value) => value.replace(/[\p{Cc}\p{Zl}\p{Zp}]/gu, "").trim());

export const quoteSchema = z.object({
  name: cleanText(100).pipe(z.string()
    .min(2, "Informe seu nome.").regex(singleLine, "Informe um nome válido.")),
  office: cleanText(120).pipe(z.string()
    .min(2, "Informe o nome do escritório.").regex(singleLine, "Informe um escritório válido.")),
  model: z.enum(QUOTE_MODELS, { message: "Escolha um dos dois modelos." }),
  contact: cleanText(254).refine((value) => {
    const digits = value.replace(/\D/g, "");
    const phone = /^\+?[\d(). -]+$/.test(value) && digits.length >= 10 && digits.length <= 15;
    return singleLine.test(value) && (phone || email.safeParse(value).success);
  }, "Informe um telefone com DDD ou um e-mail válido."),
  website: z.string().max(2048).default(""),
  // Validate timing inside the handler so malformed timestamps receive the same silent response.
  startedAt: z.unknown(),
});