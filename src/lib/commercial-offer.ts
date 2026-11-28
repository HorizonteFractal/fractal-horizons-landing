// Only confirmed commercial terms belong here; unknown terms stay hidden in JSX.
export const COMMERCIAL_PRICES = { essencial: 797, profissional: 1497 } as const;
export const DELIVERY_TERMS = {
  businessDays: 7,
  startsAfter: "materials_received",
} as const;

export function formatCommercialPrice(value: number) {
  return `R$ ${value.toLocaleString("pt-BR")}`;
}