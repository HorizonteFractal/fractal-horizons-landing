import {
  BrainCircuit,
  Workflow,
  Code2,
  Palette,
  Camera,
  Headset,
  LineChart,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Desenvolvimento web e software",
    desc: "Sites institucionais, páginas comerciais e aplicações desenvolvidas conforme os objetivos do negócio.",
  },
  {
    icon: BrainCircuit,
    title: "Inteligência artificial aplicada",
    desc: "Soluções com IA para apoiar tarefas, organizar informações e ampliar a capacidade das equipes.",
  },
  {
    icon: Workflow,
    title: "Automação de processos",
    desc: "Integração de ferramentas e automatização de etapas operacionais conforme as necessidades da empresa.",
  },
  {
    icon: Palette,
    title: "Identidade visual",
    desc: "Criação e aprimoramento de elementos visuais para comunicar a marca com consistência.",
  },
  {
    icon: Camera,
    title: "Fotografia profissional com IA",
    desc: "Produção e tratamento de imagens profissionais para perfis, equipes e comunicação empresarial.",
  },
  {
    icon: Headset,
    title: "Suporte e soluções tecnológicas",
    desc: "Apoio na escolha, implementação e manutenção de recursos tecnológicos para o negócio.",
  },
];

export function Services() {
  return (
    <section id="servicos" className="relative py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-orange">
            Nossas soluções
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
            Soluções digitais para{" "}
            <span className="text-gradient">diferentes desafios do negócio</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Desenvolvimento, criatividade e tecnologia aplicados às necessidades de cada empresa.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="group relative overflow-hidden rounded-2xl glass p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/40 animate-fade-up"
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            >
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-sunset opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40" />
              <div className="relative">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sunset text-primary-foreground shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <service.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.desc}
                </p>
              </div>
            </article>
          ))}

          <article className="group relative overflow-hidden rounded-2xl border border-[#596344] bg-gradient-to-br from-[#f0e9dc] via-[#f0e9dc] to-[#596344]/15 p-6 text-[#24251f] shadow-[0_18px_50px_-25px_rgba(61,73,49,.24)] transition-all duration-300 hover:-translate-y-1 hover:border-[#84351f]/50 animate-fade-up">
            <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#84351f]/10 blur-2xl transition-opacity duration-500 group-hover:bg-[#84351f]/20" />
            <div className="relative">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#596344]/20 bg-[#596344] text-[#f0e9dc] shadow-sm">
                <LineChart className="h-5 w-5" />
              </div>
              <span className="mt-5 block text-[10px] font-bold tracking-[.22em] text-[#84351f]">
                LAQESYS · PRODUTO SAAS PRÓPRIO
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#24251f]">
                Plataforma de Inteligência Comercial
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#24251f]/75">
                Organize informações sobre empresas, identifique aderência ao perfil de cliente e ajude sua equipe a priorizar oportunidades com base em evidências e critérios configuráveis.
              </p>
              <a
                href="/laqesys"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#84351f]/40 bg-[#84351f] px-4 py-2 text-xs font-semibold text-[#fffdf7] transition hover:border-[#84351f] hover:bg-[#84351f]"
              >
                Conheça o LAQESYS
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
