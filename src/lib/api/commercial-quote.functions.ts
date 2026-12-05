import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { quoteSchema } from "../commercial-quote";
import { saveFilteredQuote } from "./commercial-quote-abuse.server";

export const registerQuoteRequest = createServerFn({ method: "POST" })
  .inputValidator(quoteSchema)
  .handler(async ({ data }) => {
    if (getRequestHeader("sec-fetch-site") === "cross-site") return { ok: false };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    return saveFilteredQuote(data, {
      countSince: async (since) => {
        const { count, error } = await supabaseAdmin.from("quote_requests")
          .select("id", { count: "exact", head: true }).gte("created_at", since);
        return error ? null : count;
      },
      insert: async (row) => {
        const { error } = await supabaseAdmin.from("quote_requests").insert(row);
        return !error;
      },
    });
  });