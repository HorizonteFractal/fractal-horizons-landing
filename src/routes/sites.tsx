import { createFileRoute } from "@tanstack/react-router";
import { CommercialLanding } from "@/components/commercial/CommercialLanding";

export const Route = createFileRoute("/sites")({
  head: () => {
    const title = "Site para advogado a partir de R$ 795 | Horizonte Fractal";
    const description =
      "Site Essencial por R$ 795 e Profissional por R$ 1.497: perfil, áreas de atuação e contato, ou estrutura institucional ampliada com equipe, FAQ e artigos.";
    const url = "https://fractal-growth-engine.lovable.app/sites";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:site_name", content: "Horizonte Fractal" },
        { property: "og:locale", content: "pt_BR" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        /* PREENCHER: og:image e twitter:image com a mesma imagem real da página, adequada ao público jurídico, em URL HTTPS absoluta e versão 1200×630. As imagens de IA e projetos de outros setores não representam esta oferta. */
      ],
      links: [
        { rel: "preload", as: "image", href: "/images/justice-dark.webp", fetchpriority: "high" },
        { rel: "canonical", href: url },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&display=swap" },
      ],
    };
  },
  component: CommercialLanding,
});
