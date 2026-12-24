import { useState } from "react";
import { ArrowRight, Check, ShieldCheck, Eye, MessageCircle, Monitor, Smartphone, Zap, Minus, Monitor, FileText, ClipboardCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ESSENCIAL_SITE_URL, PROFISSIONAL_SITE_URL } from "@/lib/commercial-sites";
import { CommercialContact, CommercialHeader, CommercialFooter } from "./CommercialChrome";
import { CommercialShowcase } from "./CommercialShowcase";
import { CommercialQuoteForm } from "./CommercialQuoteForm";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";
import { COMMERCIAL_WHATSAPP_URL } from "@/lib/commercial-sites";
import type { QuoteModel } from "@/lib/commercial-quote";
import { COMMERCIAL_PRICES, COMMERCIAL_COMPARISON, formatCommercialPrice } from "@/lib/commercial-offer";
import { CommercialFAQ } from "./CommercialFAQ";
import backgroundStyles from "./CommercialBackgrounds.module.css";
import { CommercialLogo } from "./CommercialLogo";

const container = "mx-auto max-w-6xl px-6";
const section = "py-24 md:py-32";
const heading = "mt-3 font-display text-4xl font-semibold tracking-normal md:text-5xl";

function SectionBackground({ src, priority = false }: { src: string; priority?: boolean }) {
  return <div className={backgroundStyles.background} aria-hidden="true"><img src={src} alt="" width={1920} height={1280} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "low"} decoding="async" /></div>;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="commercial-eyebrow text-xs font-medium uppercase text-brand-orange">{children}</span>;
}

function ProductAnchor() {
  return <Button asChild variant="outline" className="h-auto rounded-full glass px-6 py-3 text-sm font-semibold"><a href="#sites-advogados">Ver sites para advogados<ArrowRight aria-hidden="true" /></a></Button>;
}

function CommercialHero() {
  return (
    <section id="inicio" className={`${backgroundStyles.section} relative pb-16 pt-36 md:pb-24 md:pt-40`}>
      <SectionBackground src="/images/justice-dark.webp" priority />
      <div className={`${container} text-center`}>
        <CommercialLogo className="mx-auto h-[120px] w-[120px] sm:h-[132px] sm:w-[132px] md:h-[160px] md:w-[160px]" />
        <p className="commercial-brand-name mx-auto mt-[29.1px] max-w-4xl font-display text-foreground"><span className="commercial-brand-label"><span>Horizonte</span>{" "}<span className="text-gradient">Fractal</span></span></p>
        <span aria-hidden="true" className="mx-auto mt-[31.2px] block h-px w-[62px] bg-primary/60" />
        <Eyebrow>SITES PROFISSIONAIS PARA ADVOGADOS E ESCRITÓRIOS</Eyebrow>
        <h1 className="mx-auto mt-[26px] max-w-4xl font-display text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl">Seu escritório no Google e <span className="text-gradient">a um clique do WhatsApp.</span></h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground md:text-lg">Apresente suas áreas de atuação e facilite o contato para a primeira consulta pelo WhatsApp. Um site com SEO básico para apoiar a visibilidade do escritório e a captação de clientes, sem promessa de posição no Google ou de resultados.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><CommercialContact /><ProductAnchor /></div>
      </div>
    </section>
  );
}

function ProblemSection() {
  const items = [
    { number: "01", title: "Apresentação profissional", text: "Apresente o advogado ou escritório e suas informações profissionais, como o registro na OAB.", Icon: ShieldCheck },
    { number: "02", title: "Áreas de atuação", text: "Explique em quais áreas jurídicas você atua e como funciona o atendimento.", Icon: Eye },
    { number: "03", title: "Primeiro contato", text: "Facilite a conversa pelo WhatsApp para quem deseja solicitar a primeira consulta.", Icon: MessageCircle },
  ];
  return (
    <section className={`${section} border-t border-border/60`} aria-labelledby="problem-title">
      <div className={container}>
        <div className="mx-auto max-w-3xl text-center"><Eyebrow>UM SITE PODE FAZER MAIS</Eyebrow><h2 id="problem-title" className={heading}>Quem procura orientação jurídica precisa entender como você pode atender.</h2>
          <p className="mt-5 text-muted-foreground">Áreas de atuação pouco claras e informações de contato difíceis de encontrar podem atrapalhar o primeiro contato com seu escritório.</p>
          <p className="mt-3 text-muted-foreground">A Horizonte Fractal organiza a apresentação do advogado, dos serviços jurídicos e dos caminhos para conversar pelo WhatsApp.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">{items.map(({ number, title, text, Icon }) => <Card key={title} className="rounded-2xl glass p-7"><div className="flex items-center justify-between text-brand-orange"><Icon className="h-6 w-6" aria-hidden="true" /><span className="font-display text-sm">{number}</span></div><h3 className="mt-6 text-xl tracking-normal">{title}</h3><p className="mt-3 text-sm text-muted-foreground">{text}</p></Card>)}</div>
      </div>
    </section>
  );
}

const products = [
  { name: "Site Essencial", badge: "ESSENCIAL", audience: "Para advogados autônomos", highlight: false, description: ["Uma presença profissional clara e organizada para apresentar sua atuação.", "Você fornece foto, nome, número da OAB e biografia; estruturamos as informações do site conforme o escopo contratado."], price: COMMERCIAL_PRICES.essencial, url: ESSENCIAL_SITE_URL, features: ["Perfil com foto, nome, número da OAB e biografia fornecidos por você.", "Até 6 áreas de atuação.", "Até 3 diferenciais.", "Formulário de contato e integração com WhatsApp.", "Design premium com cores harmonizadas à identidade visual do escritório.", "Layout responsivo para computadores, tablets e celulares.", "Botões e links de contato adaptados para dispositivos móveis.", "SEO básico.", "Cuidados técnicos relacionados à privacidade e à LGPD.", "Páginas de Termos de Uso e Política de Cookies.", "2 rodadas de ajustes.", "Publicação do site."] },
  { name: "Site Profissional", badge: "PROFISSIONAL", audience: "Para escritórios e estruturas jurídicas", highlight: true, description: ["Tudo do Essencial, com uma estrutura ampliada para apresentar o escritório.", "Mais espaço para organizar informações, orientar visitantes e facilitar a compreensão dos serviços oferecidos."], price: COMMERCIAL_PRICES.profissional, url: PROFISSIONAL_SITE_URL, features: ["Até 8 áreas de atuação.", "Até 5 diferenciais.", "Processo de atendimento apresentado em 4 etapas.", "FAQ com até 8 perguntas.", "Integração com Google Maps.", "2 atualizações de conteúdo durante o primeiro ano."] },
];;

function ProductCard({ product }: { product: typeof products[number] }) {
  return (
    <Card className={`commercial-product-card relative flex h-full min-w-0 flex-col rounded-2xl p-6 sm:p-7 lg:p-10 ${product.highlight ? "border border-brand-orange/50 bg-sunset/10" : "glass"}`}>
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="outline" className="rounded-full border-brand-orange/40 px-3 py-1 text-brand-orange">{product.badge}</Badge>
        {product.highlight && <Badge className="rounded-full bg-sunset px-3 py-1 text-primary-foreground">RECOMENDADO</Badge>}
      </div>
      <p className="mt-6 text-sm font-medium text-muted-foreground md:min-h-10">{product.audience}</p>
      <h3 className="mt-2 text-2xl tracking-normal md:text-3xl">{product.name}</h3>
      <div className="mt-4 space-y-3 text-sm text-muted-foreground md:min-h-48 lg:min-h-36">{product.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
       <p className="mt-8 font-display text-4xl font-semibold text-foreground sm:text-5xl">{formatCommercialPrice(product.price)}</p>
       {/* PREENCHER: parcelamento real de cada plano — quantidade de parcelas, valor, juros e meio de pagamento; linha opcional oculta enquanto não confirmado. */}
       {/* Quantidades e limites não informados não são inferidos das demonstrações. */}
      <div className="mb-8 mt-8">
        {product.highlight && <p className="mb-4 text-sm font-semibold text-brand-orange">Tudo do Essencial, mais:</p>}
        <ul className="space-y-4">{product.features.map((feature) => <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed"><Check className="mt-1 h-4 w-4 shrink-0 text-brand-orange" aria-hidden="true" /><span>{feature}</span></li>)}</ul>
      </div>
      <Button asChild className="mt-auto h-auto w-full rounded-full bg-sunset px-4 py-3 text-sm font-semibold shadow-soft"><a href={product.url} target="_blank" rel="noopener noreferrer">Ver {product.name}<ArrowRight aria-hidden="true" /></a></Button>
    </Card>
  );
}

function LawyerSitesSection({ onSelectModel }: { onSelectModel: (model: QuoteModel) => void }) {
  return (
    <section id="sites-advogados" className={`${section} border-y border-border/60`} aria-labelledby="products-title"><div className={container}>
      <div className="mx-auto max-w-3xl text-center"><Eyebrow>PRODUTOS EM DESTAQUE</Eyebrow><h2 id="products-title" className={heading}>Sites profissionais para <span className="text-gradient">advogados e escritórios</span></h2><p className="mt-5 text-muted-foreground">Modelos desenvolvidos para profissionais jurídicos que querem apresentar seus serviços com mais autoridade, clareza e profissionalismo na internet.</p><Button asChild variant="link" className="mt-3 h-auto whitespace-normal px-0"><a href="#showcase">Explorar demonstrações<ArrowRight aria-hidden="true" /></a></Button></div>
      <div className="mt-14 grid gap-6 md:grid-cols-2">{products.map((product) => <ProductCard key={product.name} product={product} />)}</div>
      <CommercialShowcase onSelectModel={onSelectModel} />
    </div></section>
  );
}

function ComparisonValue({ value }: { value: string }) {
  if (value === "Sim") return <span className="inline-flex text-brand-orange"><Check className="h-5 w-5" aria-hidden="true" /><span className="sr-only">Incluído</span></span>;
  if (value === "Não") return <span className="inline-flex text-muted-foreground"><Minus className="h-5 w-5" aria-hidden="true" /><span className="sr-only">Não incluído</span></span>;
  return <>{value}</>;
}

function ProductComparison() {
  return (
    <section className={section} aria-labelledby="comparison-title"><div className={container}>
       <div className="mx-auto max-w-3xl text-center"><Eyebrow>QUAL MODELO É PARA VOCÊ?</Eyebrow><h2 id="comparison-title" className={heading}>O que muda entre os dois planos?</h2><p className="mt-5 text-muted-foreground">Os dois planos incluem design premium, identidade visual harmonizada às cores do escritório, layout responsivo, botões adaptados para dispositivos móveis, SEO básico, cuidados técnicos de privacidade e LGPD, Termos de Uso, Política de Cookies e duas rodadas de ajustes. O Essencial contempla até 6 áreas de atuação e 3 diferenciais. O Profissional amplia os limites para 8 áreas e 5 diferenciais e acrescenta processo em 4 etapas, FAQ com até 8 perguntas, integração com Google Maps e duas atualizações de conteúdo durante o primeiro ano.</p></div>
      <table className="mt-14 hidden w-full text-left text-sm md:table"><caption className="sr-only">Comparação entre Site Essencial e Site Profissional</caption><thead><tr className="border-b border-border"><th scope="col" className="px-5 py-5 font-medium text-muted-foreground">Recurso</th><th scope="col" className="px-5 py-5 font-display text-lg font-semibold">Essencial</th><th scope="col" className="px-5 py-5 font-display text-lg font-semibold text-brand-orange">Profissional</th></tr></thead><tbody>{COMMERCIAL_COMPARISON.map((row) => <tr key={row.label} className="border-b border-border/60"><th scope="row" className="px-5 py-4 font-normal text-muted-foreground">{row.label}</th><td className="px-5 py-4"><ComparisonValue value={row.essencial} /></td><td className="px-5 py-4"><ComparisonValue value={row.profissional} /></td></tr>)}</tbody></table>
      <div className="mt-10 grid gap-6 md:hidden">{(["essencial", "profissional"] as const).map((model) => <Card key={model} className="min-w-0 rounded-2xl glass p-6"><h3 className="text-xl tracking-normal">{model === "essencial" ? "Essencial" : "Profissional"}</h3><dl className="mt-5">{COMMERCIAL_COMPARISON.map((row) => <div key={row.label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 border-t border-border py-3 text-sm"><dt className="text-muted-foreground">{row.label}</dt><dd><ComparisonValue value={row[model]} /></dd></div>)}</dl></Card>)}</div>
      <div className="mt-10 flex justify-center"><CommercialContact className="whitespace-normal text-center">Ainda está em dúvida? Fale conosco</CommercialContact></div>
    </div></section>
  );
}

function ConditionsSection() {
  const items = [
    { Icon: FileText, title: "Materiais fornecidos por você", text: "No Site Essencial, você fornece foto, nome, número da OAB e biografia. As informações sobre áreas de atuação e diferenciais são alinhadas no início do projeto." },
    { Icon: ClipboardCheck, title: "Duas rodadas de ajustes", text: "Cada plano inclui duas rodadas de ajustes durante o desenvolvimento." },
    { Icon: Monitor, title: "Escopo definido por plano", text: "Os recursos e limites de cada modelo estão descritos na comparação dos planos." },
  ];;
  return (
    <section id="condicoes" className={`${backgroundStyles.section} ${section} border-t border-border/60`} aria-labelledby="conditions-title">
      <SectionBackground src="/images/gavel-book.webp" />
      <div className={container}>
        <div className="mx-auto max-w-3xl text-center"><Eyebrow>ESCOPO E CONDIÇÕES</Eyebrow><h2 id="conditions-title" className={heading}>Tudo esclarecido antes de começar.</h2><p className="mt-5 text-muted-foreground">Sem surpresas: você sabe exatamente o que recebe em cada modelo.</p></div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">{items.map(({ Icon, title, text }) => <Card key={title} className="rounded-2xl glass p-7"><Icon className="h-6 w-6 text-brand-orange" aria-hidden="true" /><h3 className="mt-6 text-xl tracking-normal">{title}</h3><p className="mt-3 text-sm text-muted-foreground">{text}</p></Card>)}</div>
        <p className="mt-6 text-center text-muted-foreground">O conteúdo publicado no site é de responsabilidade do advogado e deve observar o Código de Ética e Disciplina e o Provimento 205/2021 da OAB sobre publicidade na advocacia.</p>
        {/* PREENCHER: confirmar se a redação é extra (com valor e escopo) ou incluída no Profissional antes de exibir a opção.
        <p className="mt-6 text-center text-muted-foreground">Não tem os textos? Podemos redigir para você.</p>
        */}
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    ["01", "Conversamos", "Entendemos suas áreas de atuação, o atendimento do escritório e o modelo ideal para você."],
    ["02", "Definimos", "Organizamos os materiais, os serviços jurídicos e as informações de contato do site."],
    ["03", "Desenvolvemos", "Criamos e ajustamos seu site com foco em qualidade e experiência."],
    ["04", "Publicamos", "Colocamos seu novo site no ar."],
  ];
  return <section id="como-funciona" className={`${section} border-y border-border/60`} aria-labelledby="process-title"><div className={container}><div className="mx-auto max-w-3xl text-center"><Eyebrow>PROCESSO SIMPLES</Eyebrow><h2 id="process-title" className={heading}>Do primeiro contato ao site publicado.</h2></div><ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([number, title, text]) => <li key={number} className="rounded-2xl glass p-5"><div className="flex h-12 w-12 items-center justify-center rounded-full bg-sunset font-display text-sm font-bold text-primary-foreground">{number}</div><h3 className="mt-5 text-lg tracking-normal">{title}</h3><p className="mt-3 text-sm text-muted-foreground">{text}</p></li>)}</ol><div className="mt-10 flex justify-center"><CommercialContact>Quero começar<ArrowRight aria-hidden="true" /></CommercialContact></div></div></section>;
}

function DifferentialsSection() {
  const items = [
    { Icon: Monitor, title: "Design profissional", text: "Interfaces modernas e pensadas para transmitir credibilidade." },
    { Icon: Smartphone, title: "Responsividade", text: "Seu site funciona bem em computadores, tablets e celulares." },
    { Icon: Zap, title: "Performance", text: "Estrutura desenvolvida pensando em velocidade e experiência." },
    { Icon: MessageCircle, title: "Atendimento direto", text: "Você conversa diretamente com quem desenvolve o site do seu escritório." },
  ];
  return <section className={section} aria-labelledby="differences-title"><div className={container}><div className="mx-auto max-w-3xl text-center"><Eyebrow>POR QUE HORIZONTE FRACTAL</Eyebrow><h2 id="differences-title" className={heading}>Tecnologia sem complicação.</h2></div><div className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2">{items.map(({ Icon, title, text }) => <div key={title} className="flex gap-4 border-t border-border pt-6"><Icon aria-hidden="true" className="h-6 w-6 shrink-0 text-brand-orange" /><div><h3 className="text-xl tracking-normal">{title}</h3><p className="mt-3 text-sm text-muted-foreground">{text}</p></div></div>)}</div></div></section>;
}

function AboutSection() {
  return <section id="sobre" className={`${section} border-y border-border/60`} aria-labelledby="about-title"><div className={`${container} text-center`}><h2 id="about-title" className={heading}>Uma apresentação digital para sua atuação jurídica.</h2><div className="mx-auto mt-6 max-w-3xl text-muted-foreground"><p>A Horizonte Fractal desenvolve sites para advogados e pequenos escritórios que precisam apresentar seus serviços jurídicos e facilitar o contato.</p><p className="mt-4">Organizamos as áreas de atuação, as informações do escritório e o acesso ao WhatsApp em uma apresentação profissional.</p></div></div></section>;
}

function FinalCTA({ model, onModelChange }: { model: QuoteModel | ""; onModelChange: (model: QuoteModel | "") => void }) {
  return <section id="contato" className={`${backgroundStyles.section} ${section}`} aria-labelledby="contact-title"><SectionBackground src="/images/justice-scales-sword.webp" /><div className={`${container} text-center`}><Eyebrow>PRONTO PARA COMEÇAR?</Eyebrow><h2 id="contact-title" className={`${heading} mx-auto max-w-3xl`}>Solicite seu <span className="text-gradient">orçamento</span></h2><CommercialQuoteForm model={model} onModelChange={onModelChange} /></div></section>;
}

export function CommercialLanding() {
  const [model, setModel] = useState<QuoteModel | "">("");
   return <div className="commercial-theme"><a href="#conteudo-comercial" className="skip-link">Pular para o conteúdo</a><CommercialHeader /><main id="conteudo-comercial" className="min-h-dvh"><CommercialHero /><ProblemSection /><LawyerSitesSection onSelectModel={setModel} /><ProductComparison /><CommercialFAQ /><ConditionsSection /><ProcessSection /><DifferentialsSection /><AboutSection /><FinalCTA model={model} onModelChange={setModel} /></main><CommercialFooter /><div className="max-sm:[&_span]:animate-none motion-reduce:[&_span]:animate-none"><WhatsAppFloat href={COMMERCIAL_WHATSAPP_URL} label="Falar no WhatsApp" /></div></div>;
}
