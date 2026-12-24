import { ArrowUpRight } from "lucide-react";
import landingImg from "@/assets/project-landing.jpg";
import corporateImg from "@/assets/project-corporate.jpg";

interface Project {
  title: string;
  category: string;
  desc: string;
  image: string;
  url?: string;
  link?: string;
  featured?: boolean;
  embed?: boolean;
}

const projects: Project[] = [
  {
    title: "Plataforma de Inteligência Comercial",
    category: "Produto SaaS próprio · LAQESYS",
    desc: "Leads certos, no momento certo. IA qualifica, automação nutre, o vendedor só fecha.",
    image: landingImg,
    link: "/laqesys",
    featured: true,
    embed: true,
  },
  {
    title: "Presença Corporativa Premium",
    url: "https://profissional-advocacia-demo.netlify.app/",
    category: "Demonstração de site",
    desc: "Um portal que fala com CEO. Autoridade no ar, oportunidades chegando sozinhas.",
    image: corporateImg,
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

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const destination = project.link ?? project.url;
            const internal = Boolean(destination?.startsWith("/"));
            return (
              <article
                key={project.title}
                className={`group relative overflow-hidden rounded-2xl animate-fade-up ${project.featured ? "border border-[#596344]/70 bg-[#24251f] text-[#f0e9dc] shadow-[0_18px_50px_-25px_rgba(89,100,68,.65)]" : "glass"}`}
                style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {project.embed && project.link ? (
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
                  ) : (
                    <>
                      <img
                        src={project.image}
                        alt={`Demonstração: ${project.title}`}
                        loading="lazy"
                        decoding="async"
                        width={1024}
                        height={640}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </>
                  )}
                  <div className={`pointer-events-none absolute inset-0 z-20 bg-gradient-to-t ${project.featured ? "from-[#24251f] via-[#24251f]/35" : "from-background via-background/30"} to-transparent opacity-90`} />
                  <span className={`pointer-events-none absolute left-4 top-4 z-20 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur ${project.featured ? "bg-[#f0e9dc]/95 text-[#84351f]" : "bg-background/70 text-brand-orange"}`}>
                    {project.category}
                  </span>
                </div>

                <div className="relative p-6">
                  <h3 className="font-display text-xl font-semibold">
                    {project.title}
                  </h3>
                  <p className={`mt-2 text-sm leading-relaxed ${project.featured ? "text-[#f0e9dc]/80" : "text-muted-foreground"}`}>
                    {project.desc}
                  </p>
                  <div className="mt-5">
                    {destination && (
                      <a
                        href={destination}
                        target={internal ? undefined : "_blank"}
                        rel={internal ? undefined : "noopener noreferrer"}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${project.featured ? "border-[#f0e9dc]/30 bg-[#f0e9dc]/10 text-[#f0e9dc] hover:bg-[#84351f]" : "border-border bg-background/40 hover:border-brand-orange/60 hover:bg-sunset hover:text-primary-foreground"}`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                        {project.featured ? "Conhecer o LAQESYS" : "Ver demonstração"}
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
