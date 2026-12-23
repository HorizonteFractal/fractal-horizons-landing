import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/privacidade")({
  head: () => {
    const title = "Política de Privacidade | Horizonte Fractal";
    const description = "Saiba como a Horizonte Fractal trata dados enviados nos formulários de orçamento e de interesse pelo LAQESYS, além de contatos por WhatsApp e e-mail, e como exercer seus direitos previstos na LGPD.";
    const url = "https://horizontefractal.com.br/privacidade";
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
  const handleBack = () => {
    const cameFromThisSite =
      typeof document !== "undefined" &&
      document.referrer !== "" &&
      new URL(document.referrer).origin === window.location.origin;

    if (cameFromThisSite && window.history.length > 1) {
      window.history.back();
      return;
    }

    window.location.assign("/");
  };

  return (
    <main className="mx-auto min-h-dvh max-w-3xl px-6 py-16 text-foreground md:py-24">
      <Button type="button" onClick={handleBack} variant="ghost" className="mb-8 px-0"><ArrowLeft aria-hidden="true" />Voltar</Button>
      <h1 className="font-display text-4xl font-semibold md:text-5xl">Política de Privacidade</h1>
      <p className="mt-4 text-sm text-muted-foreground">Horizonte Fractal · Atualizada em 22 de dezembro de 2026</p>
      <div className="mt-10 space-y-8 text-base leading-relaxed text-muted-foreground [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_p+p]:mt-3">
        <section><h2>Responsável pelo tratamento</h2><p>A controladora dos dados pessoais tratados por meio deste site é 67.099.285 FERNANDO JAVIER ARACENA BELLO, inscrita no CNPJ sob o nº 67.099.285/0001-30, que atua sob a marca Horizonte Fractal. A controladora define as finalidades e os meios essenciais do tratamento descrito nesta política. Para assuntos relacionados à privacidade e ao exercício dos direitos previstos na LGPD, entre em contato pelo endereço <a href="mailto:contato@horizontefractal.com.br" className="break-all underline underline-offset-4">contato@horizontefractal.com.br</a>.</p></section>
        <section><h2>Dados enviados pelos formulários</h2><p>Ao preencher o formulário de orçamento de sites, você informa nome, escritório, modelo escolhido e telefone ou e-mail. Ao preencher o formulário do LAQESYS, você informa nome, empresa, e-mail ou WhatsApp, segmento de atuação, principal desafio comercial e, se desejar, informações adicionais. A Horizonte Fractal registra esses dados para responder à solicitação, compreender o contexto informado e conversar sobre a solução ou produto solicitado.</p><p>Tratamos os dados necessários à avaliação de uma possível contratação para realizar procedimentos preliminares a seu pedido, conforme o art. 7º, V, da Lei Geral de Proteção de Dados (LGPD). Quando o contato tratar de uma dúvida geral, o tratamento poderá ocorrer com base no legítimo interesse de responder à solicitação, nos termos do art. 7º, IX, observados os direitos e as expectativas do titular.</p></section>
        <section><h2>Contato direto por WhatsApp ou e-mail</h2><p>Você também pode falar conosco diretamente pelo WhatsApp (+55 11 91200-0583) ou pelo e-mail <a href="mailto:contato@horizontefractal.com.br" className="break-all underline underline-offset-4">contato@horizontefractal.com.br</a>, sem usar o formulário. Nesse caso tratamos seu nome, seu número ou e-mail e o conteúdo da mensagem apenas para responder ao seu contato. A base legal é o art. 7º, V, da LGPD quando o contato busca contratar um serviço, e o art. 7º, IX (legítimo interesse) para responder a dúvidas gerais.</p></section>
        <section><h2>Armazenamento e serviços utilizados</h2><p>Os pedidos de orçamento e as solicitações de interesse pelo LAQESYS são armazenados no serviço de dados da aplicação, fornecido pela Lovable Cloud com Supabase, em uma base de acesso restrito; não são exibidos publicamente. Os registros dos formulários podem compartilhar a mesma estrutura técnica de armazenamento, mas são identificados pelo tipo de solicitação informado. Se não houver contratação, mantemos o pedido por até 6 meses e depois o excluímos ou anonimizamos. Se o serviço for contratado, mantemos os dados durante a vigência do contrato e pelo prazo necessário ao cumprimento de obrigações legais e à defesa de direitos.</p><p>Ao continuar no WhatsApp, você acessa um serviço da Meta. A mensagem inicial contém o modelo escolhido; nome, escritório e contato não são acrescentados automaticamente a ela. As informações que você enviar na conversa ficam sujeitas também à política de privacidade do WhatsApp.</p></section>
        <section><h2>Estatísticas de visitas</h2><p>Utilizamos a ferramenta de análise de visitas disponibilizada pela Lovable para acompanhar o uso do site e identificar oportunidades de melhoria. Segundo a documentação do fornecedor, essa ferramenta não utiliza cookies, não grava informações no dispositivo do visitante e não mantém endereços IP. A <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">política de privacidade da Lovable</a> apresenta informações sobre o tratamento realizado pelo fornecedor.</p><p>A ferramenta pode registrar informações como páginas visitadas, origem da visita, país, navegador, sistema operacional, tipo de dispositivo, tempo de permanência, velocidade de carregamento, erros e interações com botões e links. O tratamento desses dados segue as configurações e os prazos disponibilizados pelo serviço.</p></section>
        <section><h2>Cookies e armazenamento no navegador</h2><p>Além da ferramenta de análise descrita acima, recursos do site e serviços de terceiros podem utilizar cookies ou tecnologias semelhantes, como armazenamento local ou de sessão, para viabilizar funcionalidades, segurança e entrega de conteúdo. A utilização concreta depende dos recursos carregados em cada página e das configurações do navegador.</p><p>O aviso de privacidade exibido no site pode guardar no armazenamento local do navegador a informação de que foi fechado, para não ser exibido novamente em visitas posteriores naquele navegador. Esse registro é utilizado apenas para memorizar essa preferência.</p><p>Se uma sessão de acesso for utilizada, o serviço Supabase pode guardar no navegador os dados necessários para mantê-la. O formulário de orçamento não exige criar uma conta.</p><p>A página /sites incorpora demonstrações hospedadas na Netlify. Ao carregar essas demonstrações, seu navegador se conecta aos respectivos sites e à Netlify, que recebem os dados técnicos da conexão, como endereço IP e informações do navegador. Os conteúdos e eventuais recursos carregados por esses sites seguem suas próprias políticas. A fonte Cal Sans é carregada por uma folha de estilo externa hospedada em cdn.jsdelivr.net. Ao solicitar esse recurso, seu navegador compartilha com o serviço os dados técnicos usuais da conexão, como endereço IP, navegador e horário da requisição. As demais fontes utilizadas pela aplicação são disponibilizadas pelo próprio domínio.</p></section>
        <section><h2>Transferência internacional de dados</h2><p>Alguns fornecedores de tecnologia utilizados no site, incluindo serviços de hospedagem, armazenamento, análise de visitas, entrega de conteúdo e comunicação, podem realizar operações de tratamento ou armazenamento de dados pessoais fora do Brasil. Quando houver transferência internacional, ela deverá observar os requisitos da LGPD e da regulamentação da Autoridade Nacional de Proteção de Dados (ANPD), inclusive quanto ao mecanismo legal aplicável e às garantias de proteção. As informações sobre os fornecedores e suas práticas também podem ser consultadas nas respectivas políticas de privacidade.</p></section>
        <section><h2>Seus direitos e contato</h2><p>Nos termos da LGPD, você pode solicitar confirmação da existência de tratamento, acesso aos dados, correção de dados incompletos, inexatos ou desatualizados, anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei, portabilidade quando aplicável, informação sobre compartilhamento e revogação do consentimento, quando essa for a base legal utilizada. Você também pode exercer os demais direitos previstos na LGPD, observadas as condições legais. Podemos pedir informações necessárias para confirmar sua identidade e proteger seus dados.</p><p>Para falar sobre seus dados, escreva para <a href="mailto:contato@horizontefractal.com.br" className="break-all underline underline-offset-4">contato@horizontefractal.com.br</a>.</p></section>
      </div>
    </main>
  );
}
