import { ArrowUpRight } from "lucide-react";

interface Project {
  title: string;
  category: string;
  desc: string;
  url?: string;
  link?: string;
  ctaUrl?: string;
  featured?: boolean;
  embed?: boolean;
}

const projects: Project[] = [
  {
    title: "Plataforma de Inteligência Comercial",
    category: "Produto SaaS próprio · LAQESYS",
    desc: "Organiza informações sobre empresas, identifica aderência ao perfil de cliente e ajuda equipes a priorizar oportunidades com base em evidências e critérios configuráveis.",
    link: "/laqesys",
    featured: true,
    embed: true,
  },
  {
    title: "Presença Corporativa Premium",
    url: "https://profissional-advocacia-demo.netlify.app/",
    ctaUrl: "/sites",
    category: "Demonstração de site",
    desc: "Um portal que fala com CEO. Autoridade no ar, oportunidades chegando sozinhas.",
    embed: true,
  },
];

export function Projects() {
  return (
    <section id="projetos" className="relative py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-orange">
            Projetos e demonstrações
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
            Ideias e soluções em <span className="text-gradient">construção digital</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Conheça nosso produto próprio e uma demonstração de presença digital
            desenvolvida para comunicar autoridade e valor.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-16">
          {projects.map((project, index) => {
            const destination = project.link ?? project.url;
            const internal = Boolean(destination?.startsWith("/"));
            const ctaDestination = project.ctaUrl ?? destination;
            const ctaInternal = Boolean(ctaDestination?.startsWith("/"));

            if (project.featured) {
              return (
                <article
                  key={project.title}
                  className="group relative overflow-hidden rounded-3xl border border-[#596344]/70 bg-[#24251f] text-[#f0e9dc] shadow-[0_24px_70px_-28px_rgba(89,100,68,.75)] animate-fade-up md:grid md:grid-cols-[minmax(0,1.2fr)_minmax(300px,.8fr)]"
                  style={{ animationDelay: `${0.1 * (index + 1)}s` }}
                >
                  <div className="relative min-h-[260px] overflow-hidden bg-[#eee8da] md:min-h-[440px]">
                    {project.embed && project.link && (
                      <>
                        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                          <iframe
                            src={project.link}
                            title={`Prévia da página ${project.title}`}
                            loading="lazy"
                            referrerPolicy="same-origin"
                            className="absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 border-0"
                          />
                        </div>
                        <a
                          href={project.link}
                          aria-label={`Abrir página: ${project.title}`}
                          className="absolute inset-0 z-10"
                        />
                      </>
                    )}
                    <span className="pointer-events-none absolute left-5 top-5 z-20 rounded-full bg-[#f0e9dc]/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#84351f] shadow-sm">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex flex-col justify-center p-7 md:p-10 lg:p-12">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c17a5e]">
                      Produto em destaque
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-semibold leading-tight md:text-3xl lg:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#f0e9dc]/80 md:text-base">
                      {project.desc}
                    </p>
                    <div className="mt-7">
                      {destination && (
                        <a
                          href={destination}
                          target={internal ? undefined : "_blank"}
                          rel={internal ? undefined : "noopener noreferrer"}
                          className="inline-flex items-center gap-2 rounded-full bg-[#84351f] px-5 py-3 text-sm font-semibold text-[#fff8ed] shadow-lg shadow-black/15 transition-all hover:-translate-y-0.5 hover:bg-[#9a452b]"
                        >
                          Conhecer o LAQESYS
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                    <p className="mt-6 text-xs text-[#f0e9dc]/55">
                      Inteligência comercial para transformar informações em decisões.
                    </p>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={project.title}
                className="group relative overflow-hidden rounded-3xl border border-border/70 glass shadow-lg animate-fade-up md:grid md:grid-cols-[minmax(0,1.2fr)_minmax(300px,.8fr)]"
                style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              >
                <div className="relative min-h-[260px] overflow-hidden bg-muted md:min-h-[440px]">
                  {project.embed && destination && (
                    <>
                      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                        <iframe
                          src={destination}
                          title={`Prévia da página ${project.title}`}
                          loading="lazy"
                          referrerPolicy="same-origin"
                          className="absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 border-0"
                        />
                      </div>
                      <a
                        href={destination}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Abrir página: ${project.title}`}
                        className="absolute inset-0 z-10"
                      />
                    </>
                  )}
                  <span className="pointer-events-none absolute left-5 top-5 z-20 rounded-full bg-background/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-brand-orange shadow-sm backdrop-blur">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-col justify-center p-7 md:p-10 lg:p-12">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">
                    Demonstração
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight md:text-3xl lg:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
                    {project.desc}
                  </p>
                  <div className="mt-7">
                    {ctaDestination && (
                      <a
                        href={ctaDestination}
                        target={ctaInternal ? undefined : "_blank"}
                        rel={ctaInternal ? undefined : "noopener noreferrer"}
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-brand-orange/60 hover:bg-sunset hover:text-primary-foreground"
                      >
                        Ver demonstração
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
