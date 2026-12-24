import {
  BrainCircuit, Layers, ShieldCheck, Smartphone, Headset, Target,
} from "lucide-react";
import { SectionCta } from "./SectionCta";

const items = [
  { icon: Target, label: "Entendimento do contexto antes da proposta" },
  { icon: Layers, label: "Escopo e entregáveis alinhados" },
  { icon: BrainCircuit, label: "Tecnologia escolhida conforme a necessidade" },
  { icon: Smartphone, label: "Experiência responsiva quando prevista no projeto" },
  { icon: ShieldCheck, label: "Decisões apoiadas por pessoas, não apenas ferramentas" },
  { icon: Headset, label: "Comunicação direta durante o projeto" },
];

export function Differentials() {
  return (
    <section id="diferenciais" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-orange">
            Nossa abordagem
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
            Tecnologia aplicada ao <span className="text-gradient">contexto do negócio</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Cada projeto parte de uma necessidade concreta. O escopo, as ferramentas e as entregas são definidos conforme o contexto e o objetivo acordado.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.label}
              className="group flex items-start gap-3 rounded-2xl glass p-5 transition-all hover:-translate-y-0.5"
            >
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-card/60 text-brand-orange transition-colors group-hover:text-brand-gold">
                <item.icon className="h-5 w-5" />
              </div>
              <p className="pt-1 text-sm font-medium text-foreground/90">{item.label}</p>
            </div>
          ))}
        </div>

        <SectionCta label="Conversar sobre um projeto" context="Nossa abordagem" />
      </div>
    </section>
  );
}
