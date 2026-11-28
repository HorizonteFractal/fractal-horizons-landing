import assert from "node:assert/strict";
import { test } from "node:test";
import { COMMERCIAL_PRICES, DELIVERY_TERMS } from "./commercial-offer";

test("o Essencial mantém o preço de R$ 797", () => {
  assert.equal(COMMERCIAL_PRICES.essencial, 797);
});

test("o Profissional mantém o preço de R$ 1.497", () => {
  assert.equal(COMMERCIAL_PRICES.profissional, 1497);
});

test("a entrega é de até 7 dias úteis", () => {
  assert.equal(DELIVERY_TERMS.businessDays, 7);
});

test("o prazo começa após o recebimento dos materiais", () => {
  assert.equal(DELIVERY_TERMS.startsAfter, "materials_received");
});