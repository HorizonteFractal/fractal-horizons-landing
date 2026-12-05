import assert from "node:assert/strict";
import { test } from "node:test";
import { saveFilteredQuote } from "./commercial-quote-abuse.server";

const now = 1_800_000_000_000;
const request = { name: "Lia Costa", office: "Costa Advocacia", model: "Site Essencial", contact: "lia@example.com", website: "", startedAt: now - 3000 };
function fixture(count = 0) {
  const rows: unknown[] = [];
  const windows: string[] = [];
  return { rows, windows, store: {
    countSince: async (since: string) => { windows.push(since); return count; },
    insert: async (row: unknown) => { rows.push(row); return true; },
  } };
}
test("honeypot preenchido não consulta nem insere e retorna sucesso silencioso", async () => {
  const f = fixture();
  assert.deepEqual(await saveFilteredQuote({ ...request, website: "https://spam.example" }, f.store, now), { ok: true });
  assert.equal(f.rows.length, 0);
  assert.equal(f.windows.length, 0);
});
test("envio em menos de 3 segundos não insere", async () => {
  const f = fixture();
  assert.deepEqual(await saveFilteredQuote({ ...request, startedAt: now - 2999 }, f.store, now), { ok: true });
  assert.equal(f.rows.length, 0);
  assert.equal(f.windows.length, 0);
});
test("timestamp inválido, ausente ou futuro não insere", async () => {
  for (const startedAt of [undefined, null, "inválido", NaN, Infinity, 0, -1, now + 1]) {
    const f = fixture();
    assert.deepEqual(await saveFilteredQuote({ ...request, startedAt }, f.store, now), { ok: true });
    assert.equal(f.rows.length, 0);
  }
});
test("30 ou mais registros na última hora bloqueiam novas inserções", async () => {
  for (const count of [30, 31]) {
    const f = fixture(count);
    assert.deepEqual(await saveFilteredQuote(request, f.store, now), { ok: false });
    assert.equal(f.rows.length, 0);
    assert.deepEqual(f.windows, [new Date(now - 3600000).toISOString()]);
  }
});
test("envio válido aos 3 segundos com 29 registros insere apenas os campos do pedido", async () => {
  const f = fixture(29);
  assert.deepEqual(await saveFilteredQuote(request, f.store, now), { ok: true });
  assert.deepEqual(f.rows, [{ name: "Lia Costa", office: "Costa Advocacia", model: "Site Essencial", contact: "lia@example.com" }]);
});
test("remove controles e espaços dos textos antes de inserir", async () => {
  const f = fixture();
  await saveFilteredQuote({ ...request, name: "  Lia\u0000 Costa  ", office: " Costa\n Advocacia ", contact: " lia\t@example.com " }, f.store, now);
  assert.deepEqual(f.rows, [{ name: "Lia Costa", office: "Costa Advocacia", model: "Site Essencial", contact: "lia@example.com" }]);
});
test("falha na contagem bloqueia sem inserir", async () => {
  const f = fixture();
  assert.deepEqual(await saveFilteredQuote(request, { ...f.store, countSince: async () => null }, now), { ok: false });
  assert.equal(f.rows.length, 0);
});