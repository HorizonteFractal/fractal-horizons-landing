// Only confirmed commercial terms belong here; unknown terms stay hidden in JSX.
export const COMMERCIAL_PRICES = { essencial: 795, profissional: 1497 } as const;
// Presentation-only scope: these values do not provision features in the demos.
export const COMMERCIAL_COMPARISON = [
  { label: "Perfil com foto, nome, OAB e biografia", essencial: "Sim", profissional: "Sim" },
  { label: "Áreas de atuação", essencial: "Até 6", profissional: "Até 8" },
  { label: "Diferenciais", essencial: "Até 3", profissional: "Até 5" },
  { label: "WhatsApp e formulário de contato", essencial: "Sim", profissional: "Sim" },
  { label: "Design premium e cores alinhadas à identidade visual", essencial: "Sim", profissional: "Sim" },
  { label: "Layout responsivo (computador, tablet e celular)", essencial: "Sim", profissional: "Sim" },
  { label: "Botões e links adaptados para dispositivos móveis", essencial: "Sim", profissional: "Sim" },
  { label: "SEO básico", essencial: "Sim", profissional: "Sim" },
  { label: "Cuidados técnicos de privacidade e LGPD", essencial: "Sim", profissional: "Sim" },
  { label: "Termos de Uso e Política de Cookies", essencial: "Sim", profissional: "Sim" },
  { label: "Rodadas de ajustes", essencial: "2", profissional: "2" },
  { label: "Processo de atendimento em etapas", essencial: "Não", profissional: "4 etapas" },
  { label: "Perguntas frequentes", essencial: "Não", profissional: "Até 8" },
  { label: "Integração com Google Maps", essencial: "Não", profissional: "Sim" },
  { label: "Atualizações de conteúdo no primeiro ano", essencial: "Não", profissional: "2" },
] as const;

export function formatCommercialPrice(value: number) {
  return `R$ ${value.toLocaleString("pt-BR")}`;
}
