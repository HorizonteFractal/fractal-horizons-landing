import { Search, Code2, Rocket } from "lucide-react";

const steps = [
  {
    n: "01",
    title: "Entendimento",
    desc: "Entendemos o contexto, os objetivos e as necessidades do projeto.",
    icon: Search,
  },
  {
    n: "02",
    title: "Desenvolvimento",
    desc: "Construímos a solução conforme o escopo e as prioridades alinhadas.",
    icon: Code2,
  },
  {
    n: "03",
    title: "Entrega",
    desc: "Validamos os entregáveis e organizamos a publicação ou a entrega.",
    icon: Rocket,
  },
];

export function ComoTrabalhamos() {
  return (
    <section id="como-trabalhamos" className="relative py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-orange">
            Nosso fluxo
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
            Como <span className="text-gradient">trabalhamos</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Etapas claras, com escopo alinhado antes do início.
          </p>
        </div>

        <ol className="relative mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <li
                key={step.n}
                className="relative flex flex-col items-center text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sunset font-display text-sm font-bold text-primary-foreground shadow-[0_0_30px_-6px_oklch(0.78_0.13_82/0.45)]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-5 w-full rounded-2xl glass p-5">
                  <span className="font-display text-xs font-bold text-brand-orange/70">
                    {step.n}
                  </span>
                  <h3 className="mt-1 font-display text-base font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {step.desc}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
