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

      stage = "brevo_notification";
      const brevoApiKey = process.env.BREVO_API_KEY;
      if (!brevoApiKey) {
        console.error("[LAQESYS interest] Notification not sent", { reason: "missing_brevo_api_key" });
        return { ok: true };
      }

      const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
      })[character] ?? character);
      const notificationText = [
        "Nova solicitação de interesse — LAQESYS",
        "",
        `Nome: ${data.name}`,
        `Empresa: ${data.office}`,
        `Contato: ${data.contact}`,
        `Segmento: ${data.segment}`,
        `Desafio: ${data.challenge}`,
        `Detalhes: ${data.details || "Não informado"}`,
      ].join("\\n");
      const notificationHtml = [
        "<h2>Nova solicitação de interesse — LAQESYS</h2>",
        `<p><strong>Nome:</strong> ${escapeHtml(data.name)}</p>`,
        `<p><strong>Empresa:</strong> ${escapeHtml(data.office)}</p>`,
        `<p><strong>Contato:</strong> ${escapeHtml(data.contact)}</p>`,
        `<p><strong>Segmento:</strong> ${escapeHtml(data.segment)}</p>`,
        `<p><strong>Desafio:</strong> ${escapeHtml(data.challenge)}</p>`,
        `<p><strong>Detalhes:</strong> ${escapeHtml(data.details || "Não informado")}</p>`,
      ].join("");
      try {
        const emailResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
          method: "POST",
          headers: {
            accept: "application/json",
            "api-key": brevoApiKey,
            "content-type": "application/json",
          },
          body: JSON.stringify({
            sender: { name: "LAQESYS | Horizonte Fractal", email: "contato@horizontefractal.com.br" },
            to: [{ email: "laqesys@horizontefractal.com.br" }],
            replyTo: { email: "contato@horizontefractal.com.br", name: "Horizonte Fractal" },
            subject: "Nova solicitação de interesse — LAQESYS",
            textContent: notificationText,
            htmlContent: notificationHtml,
            tags: ["laqesys-interest"],
          }),
        });
        if (!emailResponse.ok) {
          console.error("[LAQESYS interest] Brevo notification failed", { status: emailResponse.status });
        } else {
          console.info("[LAQESYS interest] Brevo notification accepted");
        }
      } catch (emailError) {
        logRegistrationFailure(stage, emailError);
      }
      return { ok: true };
    } catch (error) {
      logRegistrationFailure(stage, error);
      return { ok: false };
    }
  });
