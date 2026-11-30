import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/privacidade")({
  head: () => {
    const title = "Política de Privacidade | Horizonte Fractal";
    const description = "Saiba como a Horizonte Fractal usa os dados do formulário de orçamento para contato e como exercer seus direitos previstos na LGPD.";
    const url = "https://fractal-growth-engine.lovable.app/privacidade";
    return {
      meta: [
        { title }, { name: "description", content: description },
        { property: "og:title", content: title }, { property: "og:description", content: description },
        { property: "og:type", content: "website" }, { property: "og:url", content: url },
        { name: "twitter:card", content: "summary" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="mx-auto min-h-dvh max-w-3xl px-6 py-16 text-foreground md:py-24">
      <Button asChild variant="ghost" className="mb-8 px-0"><Link to="/sites"><ArrowLeft aria-hidden="true" />Voltar aos sites para advogados</Link></Button>
      <h1 className="font-display text-4xl font-semibold md:text-5xl">Política de Privacidade</h1>
      <p className="mt-4 text-sm text-muted-foreground">Horizonte Fractal · Atualizada em 28 de novembro de 2026</p>
      <div className="mt-10 space-y-8 text-base leading-relaxed text-muted-foreground [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_p+p]:mt-3">
        <section><h2>Dados do pedido de orçamento</h2><p>Ao preencher o formulário, você informa nome, escritório, modelo de site escolhido e telefone ou e-mail. A Horizonte Fractal registra essas informações para responder ao pedido e conversar com você sobre o site solicitado. Não usamos os dados desse formulário para outras finalidades.</p><p>Tratamos esses dados para realizar os procedimentos preliminares relacionados à contratação, a seu pedido, conforme o art. 7º, V, da Lei Geral de Proteção de Dados (LGPD).</p></section>
        <section><h2>Armazenamento e serviços utilizados</h2><p>O pedido é armazenado no serviço de dados da aplicação, fornecido pela Lovable Cloud com Supabase. O acesso aos pedidos é restrito; não são exibidos publicamente. Mantemos os dados pelo tempo necessário ao atendimento do pedido e ao cumprimento de obrigações legais aplicáveis.</p><p>Ao continuar no WhatsApp, você acessa um serviço da Meta. A mensagem inicial contém o modelo escolhido; nome, escritório e contato não são acrescentados automaticamente a ela. As informações que você enviar na conversa ficam sujeitas também à política de privacidade do WhatsApp.</p></section>
        <section><h2>Estatísticas de visitas</h2><p>A análise de visitas da Lovable não usa cookies, não armazena nada no dispositivo do visitante, não mantém endereços IP e não identifica visitantes. Lovable coleta esses dados para nós. A <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">política de privacidade da Lovable</a> explica como ela os trata.</p><p>São registrados as páginas visitadas, a origem das visitas, o país, o navegador, o sistema operacional, o tipo de dispositivo, o tempo de permanência, a velocidade de carregamento, os erros e os cliques em botões e links. Os dados detalhados são mantidos por 90 dias e os resumos diários por um ano.</p><p>Registramos cliques e outras ações de todos os visitantes, exceto quando o navegador envia um sinal de Controle Global de Privacidade (Global Privacy Control).</p><p>Contamos estatísticas básicas de visita para todos os visitantes: páginas visitadas, tempo na página, velocidade e erros. Isso não usa cookies nem identifica você.</p></section>
        <section><h2>Hospedagem, sessão e demonstrações</h2><p>Nosso provedor de hospedagem define um cookie estritamente necessário. Ele garante que todas as páginas que você carrega venham da mesma versão do site. Não contém informações sobre você e expira em até 7 dias.</p><p>Se uma sessão de acesso for utilizada, o serviço Supabase pode guardar no navegador os dados necessários para mantê-la. O formulário de orçamento não exige criar uma conta.</p><p>A página /sites incorpora demonstrações hospedadas na Netlify. Ao carregar essas demonstrações, seu navegador se conecta aos respectivos sites e à Netlify, que recebem os dados técnicos da conexão, como endereço IP e informações do navegador. Os conteúdos e eventuais recursos carregados por esses sites seguem suas próprias políticas. A página também carrega fontes do Google Fonts, cujo serviço recebe os dados técnicos necessários à conexão.</p></section>
        <section><h2>Seus direitos e contato</h2><p>Nos termos da LGPD, você pode solicitar confirmação do tratamento, acesso, correção, informações sobre compartilhamento e, quando aplicável, exclusão dos dados ou outros direitos previstos na lei. Podemos pedir informações necessárias para confirmar sua identidade e proteger seus dados.</p><p>Para falar sobre seus dados, escreva para <a href="mailto:contato@horizontefractal.com.br" className="break-all underline underline-offset-4">contato@horizontefractal.com.br</a>.</p>{/* PREENCHER: razão social e CNPJ reais do responsável pelo tratamento, quando disponíveis. */}</section>
      </div>
    </main>
  );
}