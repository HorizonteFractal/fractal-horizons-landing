import {
  BrainCircuit, Workflow, Code2, Rocket, LineChart, Layers, MessageCircle, ArrowRight,
} from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { SectionCta } from "./SectionCta";

const services = [
  { icon: BrainCircuit, title: "IA que trabalha por você", desc: "Agentes inteligentes atendem clientes, qualificam leads e tomam decisões. Sua equipe foca no que importa." },
  { icon: Workflow, title: "Fim do trabalho manual", desc: "Processos que sugavam horas agora rodam sozinhos. Menos erro, menos custo, mais velocidade." },
  { icon: Code2, title: "Software feito pra sua realidade", desc: "Nada de adaptar o negócio ao sistema. Criamos a ferramenta que sua operação sempre precisou." },
  { icon: Layers, title: "Transformação digital de verdade", desc: "Um plano claro para modernizar sua empresa. Tecnologia com propósito, resultado no P&L." },
  { icon: Rocket, title: "Presença que gera cliente", desc: "Sites e páginas que posicionam sua marca como referência e convertem visita em oportunidade real." },
  { icon: LineChart, title: "Máquina de aquisição previsível", desc: "SEO, mídia paga e dados unidos. Todo mês, novos clientes chegando de forma consistente." },
];

export function Services() {
  return (
    <section id="servicos" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-orange">Nossas soluções</span>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">Tudo que sua empresa precisa <span className="text-gradient">para crescer sem travar</span></h2>
          <p className="mt-4 text-muted-foreground">Um único parceiro. Soluções integradas. Tecnologia com propósito para cada desafio do negócio.</p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article key={s.title} className="group relative overflow-hidden rounded-2xl glass p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/40 animate-fade-up" style={{ animationDelay: `${0.1 * (i + 1)}s` }}>
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-sunset opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40" />
              <div className="relative">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sunset text-primary-foreground shadow-lg transition-transform duration-300 group-hover:scale-110"><s.icon className="h-5 w-5" /></div>
                <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2"><a href={getWhatsAppUrl(s.title)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-sunset px-3.5 py-2 text-xs font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"><MessageCircle className="h-3.5 w-3.5" />Descobrir oportunidades<ArrowRight className="h-3 w-3" /></a></div>
              </div>
            </article>
          ))}
          <article className="group relative overflow-hidden rounded-2xl border border-[#c9bead] bg-gradient-to-br from-[#f0e9dc] via-[#eee5d7] to-[#e2dacb] p-6 text-[#24251f] shadow-[0_18px_50px_-25px_rgba(61,73,49,.24)] transition-all duration-300 hover:-translate-y-1 hover:border-[#a9472d]/50 animate-fade-up">
            <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#a9472d]/10 blur-2xl transition-opacity duration-500 group-hover:bg-[#a9472d]/20" />
            <div className="relative">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#596344]/20 bg-[#596344] text-[#f0e9dc] shadow-sm"><LineChart className="h-5 w-5"/></div>
              <span className="mt-5 block text-[10px] font-bold tracking-[.22em] text-[#84351f]">LAQESYS · PRODUTO DE INTELIGÊNCIA</span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#24251f]">Plataforma de Inteligência Comercial</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#625d50]">Organize informações sobre empresas, identifique aderência ao perfil de cliente e ajude sua equipe a priorizar oportunidades com base em evidências e critérios configuráveis.</p>
              <a href="/laqesys" className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#84351f]/40 bg-[#84351f] px-4 py-2 text-xs font-semibold text-[#fffdf7] transition hover:border-[#652816] hover:bg-[#652816]">Conheça o LAQESYS <ArrowRight className="h-3.5 w-3.5"/></a>
            </div>
          </article>
        </div>
        <SectionCta label="Quero acelerar meu negócio" hint="Não sabe por onde começar? A gente mostra o caminho." />
      </div>
    </section>
  );
}
