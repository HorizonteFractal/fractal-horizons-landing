import { useState } from "react";
import { ArrowUpRight, Eye } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import landingImg from "@/assets/project-landing.jpg";
import impactflowImg from "@/assets/hero-dashboard.jpg";
import transportImg from "@/assets/project-transport.jpg";
import corporateImg from "@/assets/project-corporate.jpg";

interface Project {
  title: string;
  category: string;
  desc: string;
  image: string;
  url?: string;
  link?: string;
  previewUrl?: string;
  featured?: boolean;
}

function LiveProjectPreview({ title, url, image }: { title: string; url: string; image: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <img
        src={failed ? image : `https://image.thum.io/get/width/1280/crop/800/noanimate/${url}`}
        alt={`Prévia de ${title}`}
        loading="lazy"
        decoding="async"
        width={1280}
        height={800}
        onError={() => setFailed(true)}
        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
      />
    </div>
  );
}

const projects: Project[] = [
  {
    title: "Plataforma de Inteligência Comercial",
    category: "Produto próprio · LAQESYS",
    desc: "Leads certos, no momento certo. IA qualifica, automação nutre, o vendedor só fecha.",
    image: landingImg,
    link: "/laqesys",
    previewUrl: "https://horizontefractal.com.br/laqesys",
    featured: true,
  },
  {
    title: "Dashboard de indicadores",
    category: "Demonstração conceitual",
    desc: "Exemplo de painel visual para organizar indicadores e apoiar a leitura de informações.",
    image: impactflowImg,
    url: "https://lingering-bar-71b4.fernando-aracenabello.workers.dev/",
  },
  {
    title: "Interface para operação logística",
    category: "Demonstração conceitual",
    desc: "Exemplo visual de uma interface digital para organizar informações de uma operação logística.",
    image: transportImg,
  },
  {
    title: "Site institucional para advocacia",
    url: "https://profissional-advocacia-demo.netlify.app/",
    category: "Demonstração de site",
    desc: "Demonstração de uma estrutura institucional para apresentar um profissional e facilitar o contato.",
    image: corporateImg,
  },
];

export function Projects() {
  return (
    <section id="projetos" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-orange">
            Projetos e demonstrações
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">
            Ideias e soluções em <span className="text-gradient">construção digital</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Conheça produtos, iniciativas e demonstrações que ajudam a apresentar
            diferentes possibilidades de aplicação da tecnologia.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => {
            const destination = p.link ?? p.url;
            const internal = Boolean(destination?.startsWith("/"));
            return (
              <article
                key={p.title}
                className={`group relative overflow-hidden rounded-2xl animate-fade-up ${p.featured ? "border border-[#596344]/70 bg-[#24251f] text-[#f0e9dc] shadow-[0_18px_50px_-25px_rgba(89,100,68,.65)]" : "glass"}`}
                style={{ animationDelay: `${0.1 * (i + 1)}s` }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {p.url || p.previewUrl ? (
                    <>
                      <LiveProjectPreview title={p.title} url={p.previewUrl ?? p.url!} image={p.image} />
                      {destination && (
                        <a
                          href={destination}
                          target={internal ? undefined : "_blank"}
                          rel={internal ? undefined : "noopener noreferrer"}
                          aria-label={internal ? `Abrir página: ${p.title}` : `Ver demonstração: ${p.title}`}
                          className="absolute inset-0 z-10"
                        />
                      )}
                    </>
                  ) : (
                    <img
                      src={p.image}
                      alt={`Demonstração: ${p.title}`}
                      loading="lazy"
                      decoding="async"
                      width={1024}
                      height={640}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className={`pointer-events-none absolute inset-0 z-20 bg-gradient-to-t ${p.featured ? "from-[#24251f] via-[#24251f]/35" : "from-background via-background/30"} to-transparent opacity-90`} />
                  <span className={`pointer-events-none absolute left-4 top-4 z-20 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur ${p.featured ? "bg-[#f0e9dc]/95 text-[#84351f]" : "bg-background/70 text-brand-orange"}`}>
                    {p.category}
                  </span>
                </div>

                <div className="relative p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold">
                      {destination ? (
                        <a href={destination} target={internal ? undefined : "_blank"} rel={internal ? undefined : "noopener noreferrer"}>
                          {p.title}
                        </a>
                      ) : p.title}
                    </h3>
                    <ArrowUpRight className={`h-5 w-5 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${p.featured ? "text-[#f0e9dc]/70 group-hover:text-[#f0e9dc]" : "text-muted-foreground group-hover:text-brand-orange"}`} />
                  </div>
                  <p className={`mt-2 text-sm leading-relaxed ${p.featured ? "text-[#f0e9dc]/80" : "text-muted-foreground"}`}>
                    {p.desc}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/40 px-4 py-2 text-xs font-semibold transition-all hover:border-brand-orange/60 hover:bg-sunset hover:text-primary-foreground"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                        Ver demonstração
                      </a>
                    )}
                    {p.link && (
                      <a
                        href={p.link}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${p.featured ? "border-[#f0e9dc]/30 bg-[#f0e9dc]/10 text-[#f0e9dc] hover:bg-[#84351f]" : "border-border bg-background/40 hover:border-brand-orange/60 hover:bg-sunset hover:text-primary-foreground"}`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                        Conhecer o LAQESYS
                      </a>
                    )}
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${p.featured ? "border-[#f0e9dc]/30 bg-[#f0e9dc]/10 text-[#f0e9dc] hover:bg-[#84351f]" : "border-border bg-background/40 hover:border-brand-orange/60 hover:bg-sunset hover:text-primary-foreground"}`}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Conversar sobre um projeto
                    </a>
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
