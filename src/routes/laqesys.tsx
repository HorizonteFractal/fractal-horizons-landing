import { createFileRoute } from "@tanstack/react-router";
import { LaqesysLanding } from "@/components/laqesys/LaqesysLanding";

export const Route = createFileRoute("/laqesys")({
  head: () => {
    const title = "LAQESYS | Turn Data Into Decisions";
    const description = "Inteligência e qualificação comercial para transformar informações em decisões melhores. Conheça o LAQESYS.";
    const url = "https://horizontefractal.com.br/laqesys";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "robots", content: "index, follow" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:site_name", content: "LAQESYS" },
        { property: "og:locale", content: "pt_BR" },
        { name: "twitter:card", content: "summary" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: LaqesysLanding,
});
