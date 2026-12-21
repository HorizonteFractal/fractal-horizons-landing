import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { z } from "zod";

const clean = (max: number) => z.string().max(max).transform((v) => v.replace(/[\p{Cc}\p{Zl}\p{Zp}<>]/gu, "").trim());
const interestSchema = z.object({
  name: clean(100).pipe(z.string().min(2)),
  office: clean(120).pipe(z.string().min(2)),
  contact: clean(254).pipe(z.string().min(5).refine((value) => { const digits = value.replace(/\\D/g, ""); const phone = /^\\+?[\\d(). -]+$/.test(value) && digits.length >= 10 && digits.length <= 15; return phone || z.string().email().safeParse(value).success; }, "Informe um telefone com DDD ou um e-mail válido.")),
  segment: z.enum(["Energia solar", "Climatização comercial/industrial", "Distribuição e fornecedores", "Outro mercado B2B"]),
  challenge: z.enum(["Organizar informações comerciais", "Identificar oportunidades", "Qualificar empresas e contatos", "Priorizar oportunidades", "Outro"]),
  details: clean(1000).default(""),
  website: z.string().max(2048).default(""),
  startedAt: z.number().int().positive(),
});

export const registerLaqesysInterest = createServerFn({ method: "POST" })
  .inputValidator(interestSchema)
  .handler(async ({ data }) => {
    if (getRequestHeader("sec-fetch-site") === "cross-site") return { ok: false };
    const now = Date.now();
    if (data.website !== "" || data.startedAt > now || now - data.startedAt < 3000) return { ok: true };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    try {
      const since = new Date(now - 60 * 60 * 1000).toISOString();
      const { count, error: countError } = await supabaseAdmin.from("quote_requests")
        .select("id", { count: "exact", head: true }).gte("created_at", since);
      if (countError || count === null || count >= 30) return { ok: false };
      const { error } = await supabaseAdmin.from("quote_requests").insert({
        name: data.name,
        office: data.office,
        model: [`LAQESYS | ${data.segment} | ${data.challenge}`, data.details].filter(Boolean).join(" | "),
        contact: data.contact,
      });
      return { ok: !error };
    } catch {
      return { ok: false };
    }
  });
