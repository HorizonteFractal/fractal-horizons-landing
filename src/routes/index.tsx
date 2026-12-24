import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { ComoTrabalhamos } from "@/components/landing/ComoTrabalhamos";
import { Services } from "@/components/landing/Services";
import { Differentials } from "@/components/landing/Differentials";
import { Tecnologias } from "@/components/landing/Tecnologias";
import { Projects } from "@/components/landing/Projects";
import { PreCta } from "@/components/landing/PreCta";
import { CtaFinal } from "@/components/landing/CtaFinal";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";

export const Route = createFileRoute("/")({
  head: () => {
    const title = "Horizonte Fractal | Tecnologia e Soluções Digitais para Negócios";
    const description =
      "Desenvolvimento web e software, inteligência artificial, automação, identidade visual, fotografia profissional com IA e soluções tecnológicas para negócios.";
    const url = "https://horizontefractal.com.br/";
    const image =
      "https://storage.googleapis.com/gpt-engineer-file-uploads/Qj4rx55C9NWoCCD3FSO3wFi1Bpk2/social-images/social-1780591805005-Banner_LinkedIn_1200x630_com_gradiente.webp";
    const keywords =
      "Horizonte Fractal, soluções digitais, desenvolvimento web, desenvolvimento de software, inteligência artificial, automação, identidade visual, fotografia profissional com IA, suporte tecnológico";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "keywords", content: keywords },
        { name: "robots", content: "index, follow" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:locale", content: "pt_BR" },
        { property: "og:site_name", content: "Horizonte Fractal" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: image },
      ],
      links: [
        { rel: "canonical", href: url },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": `${url}#organization`,
                name: "Horizonte Fractal",
                url,
                logo: image,
                sameAs: [
                  "https://www.facebook.com/profile.php?id=61590574383706",
                  "https://www.instagram.com/horizontefractal.web/",
                ],
                contactPoint: {
                  "@type": "ContactPoint",
                  telephone: "+55 11 91200-0583",
                  contactType: "customer service",
                  areaServed: "BR",
                  availableLanguage: ["Portuguese"],
                },
              },
              {
                "@type": "WebSite",
                "@id": `${url}#website`,
                url,
                name: "Horizonte Fractal",
                inLanguage: "pt-BR",
                publisher: { "@id": `${url}#organization` },
              },
              {
                "@type": "LocalBusiness",
                "@id": `${url}#localbusiness`,
                name: "Horizonte Fractal",
                description,
                url,
                image,
                telephone: "+55 11 91200-0583",
                priceRange: "$$",
                areaServed: "BR",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Campinas",
                  addressRegion: "SP",
                  addressCountry: "BR",
                },
                sameAs: [
                  "https://www.facebook.com/profile.php?id=61590574383706",
                  "https://www.instagram.com/horizontefractal.web/",
                ],
                makesOffer: [
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Inteligência Artificial Aplicada" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Automação de Processos" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Desenvolvimento de Software Sob Medida" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Transformação Digital" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Presença Digital de Alta Performance" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Aceleração de Crescimento (SEO & Ads)" } },
                ],
              },
            ],
          }),
        },
      ],
    };
  },
  component: Index,
});

function Index() {
  return (
    <>
      <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
      <main id="conteudo" className="relative min-h-dvh overflow-x-hidden">
        <Nav />
        <Hero />
        <Tecnologias />
        <Services />
        <ComoTrabalhamos />
        <Differentials />
        <Projects />
        <PreCta />
        <CtaFinal />
        <Footer />
        <WhatsAppFloat />
      </main>
    </>
  );
}
