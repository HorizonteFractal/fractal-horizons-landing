import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { z } from "zod";

const clean = (max: number) => z.string().max(max).transform((v) => v.replace(/[\p{Cc}\p{Zl}\p{Zp}<>]/gu, "").trim());
const interestSchema = z.object({
  name: clean(100).pipe(z.string().min(2)),
  office: clean(120).pipe(z.string().min(2)),
  contact: clean(254).pipe(z.string().min(5).refine((value) => { const digits = value.replace(/\D/g, ""); const phone = /^\+?[\d(). -]+$/.test(value) && digits.length >= 10 && digits.length <= 15; return phone || z.string().email().safeParse(value).success; }, "Informe um telefone com DDD ou um e-mail válido.")),
  segment: z.enum(["Energia solar", "Climatização comercial/industrial", "Distribuição e fornecedores", "Outro mercado B2B"]),
  challenge: z.enum(["Organizar informações comerciais", "Identificar oportunidades", "Qualificar empresas e contatos", "Priorizar oportunidades", "Outro"]),
  details: clean(1000).default(""),
  website: z.string().max(2048).default(""),
  startedAt: z.number().int().positive(),
});

function logRegistrationFailure(stage: string, error: unknown) {
  const details = error && typeof error === "object" ? error as { code?: unknown; status?: unknown; name?: unknown } : {};
  console.error("[LAQESYS interest] Registration failed", {
    stage,
    code: typeof details.code === "string" ? details.code : undefined,
    status: typeof details.status === "number" ? details.status : undefined,
    errorName: typeof details.name === "string" ? details.name : undefined,
  });
}

export const registerLaqesysInterest = createServerFn({ method: "POST" })
  .inputValidator(interestSchema)
  .handler(async ({ data }) => {
    console.info("[LAQESYS interest] Handler entered");
    if (getRequestHeader("sec-fetch-site") === "cross-site") {
      console.warn("[LAQESYS interest] Request blocked", { stage: "cross_site_guard" });
      return { ok: false };
    }
    const now = Date.now();
    if (data.website !== "" || data.startedAt > now || now - data.startedAt < 3000) {
      console.info("[LAQESYS interest] Request filtered", {
        reason: data.website !== "" ? "honeypot" : data.startedAt > now ? "future_timestamp" : "minimum_completion_time",
      });
      return { ok: true };
    }

    let stage = "supabase_client_initialization";
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const since = new Date(now - 60 * 60 * 1000).toISOString();

      stage = "rate_limit_count";
      const { count, error: countError } = await supabaseAdmin.from("quote_requests")
        .select("id", { count: "exact", head: true }).gte("created_at", since);
      if (countError) {
        logRegistrationFailure(stage, countError);
        return { ok: false };
      }
      if (count === null) {
        logRegistrationFailure(stage, { name: "MissingCountResult" });
        return { ok: false };
      }
      if (count >= 30) return { ok: false };

      stage = "insert_quote_request";
      const { error } = await supabaseAdmin.from("quote_requests").insert({
        name: data.name,
        office: data.office,
        model: [`LAQESYS | ${data.segment} | ${data.challenge}`, data.details].filter(Boolean).join(" | "),
        contact: data.contact,
      });
      if (error) {
        logRegistrationFailure(stage, error);
        return { ok: false };
      }
      return { ok: true };
    } catch (error) {
      logRegistrationFailure(stage, error);
      return { ok: false };
    }
  });
