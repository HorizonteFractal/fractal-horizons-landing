// Only confirmed commercial terms belong here; unknown terms stay hidden in JSX.
export const COMMERCIAL_PRICES = { essencial: 795, profissional: 1497 } as const;
// Presentation-only scope: these values do not provision features in the demos.
export const COMMERCIAL_COMPARISON = [
  { label: "Perfil do advogado", essencial: "Sim", profissional: "Sim" },
  { label: "Áreas de atuação", essencial: "Sim", profissional: "Sim" },
  { label: "WhatsApp", essencial: "Sim", profissional: "Sim" },
  { label: "Formulário de contato", essencial: "Sim", profissional: "Ampliado" },
  { label: "SEO básico", essencial: "Sim", profissional: "Sim" },
  { label: "Apresentação institucional", essencial: "Não", profissional: "Sim" },
  { label: "Apresentação da equipe", essencial: "Não", profissional: "Sim" },
  { label: "Informações institucionais do escritório", essencial: "Não", profissional: "Sim" },
  { label: "Qualificações e formação", essencial: "Não", profissional: "Sim" },
  { label: "Espaço para avaliações de clientes (conforme regras da OAB)", essencial: "Não", profissional: "Sim" },
  { label: "Perguntas frequentes", essencial: "Não", profissional: "Sim" },
  { label: "Blog / artigos", essencial: "Não", profissional: "Sim" },
  { label: "Estrutura ampliada de conversão", essencial: "Não", profissional: "Sim" },
] as const;
export const DELIVERY_TERMS = {
  businessDays: 7,
  startsAfter: "materials_received",
} as const;

export function formatCommercialPrice(value: number) {
  return `R$ ${value.toLocaleString("pt-BR")}`;
}