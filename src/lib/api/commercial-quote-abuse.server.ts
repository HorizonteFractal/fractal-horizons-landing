import { quoteSchema } from "../commercial-quote";

type QuoteRow = { name: string; office: string; model: string; contact: string };
type QuoteStore = {
  countSince: (since: string) => Promise<number | null>;
  insert: (row: QuoteRow) => Promise<boolean>;
};

// No request identifiers, IPs or timing metadata are persisted.
export async function saveFilteredQuote(input: unknown, store: QuoteStore, now = Date.now()) {
  const parsed = quoteSchema.safeParse(input);
  if (!parsed.success) return { ok: false };
  const { name, office, model, contact, website, startedAt } = parsed.data;
  if (website !== "" || typeof startedAt !== "number" || !Number.isSafeInteger(startedAt)
    || startedAt <= 0 || startedAt > now || now - startedAt < 3000) {
    return { ok: true };
  }
  try {
    const count = await store.countSince(new Date(now - 60 * 60 * 1000).toISOString());
    if (count === null || count >= 30) return { ok: false };
    return { ok: await store.insert({ name, office, model, contact }) };
  } catch {
    return { ok: false };
  }
}