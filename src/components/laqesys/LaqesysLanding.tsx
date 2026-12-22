import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BrainCircuit, ChartNoAxesCombined, Crosshair, Database, Menu, Network, ShieldCheck, Workflow } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { registerLaqesysInterest } from "@/lib/api/laqesys-interest.functions";
import styles from "./laqesys.module.css";

const benefits = [
  { icon: Crosshair, title: "Mais foco no tempo comercial", text: "Ajude a equipe a enxergar quais empresas combinam com o perfil de cliente que a operação procura — antes de investir tempo em cada contato ou visita." },
  { icon: BrainCircuit, title: "Critérios além da impressão", text: "Compare informações, sinais de atividade, estrutura e lacunas com critérios definidos para o seu negócio. A análise mostra também o que ainda precisa ser confirmado." },
  { icon: Network, title: "Sua operação, seus critérios", text: "Ajuste a qualificação ao segmento, à região, ao porte de empresa e à forma como sua equipe vende. A plataforma não impõe um roteiro comercial único." },
];

const steps = [
  { n: "01", title: "Definimos o mercado e o perfil", text: "A operação começa com um recorte: por exemplo, integradoras de energia solar de determinado porte, região ou especialidade. Os critérios são definidos com a equipe comercial." },
  { n: "02", title: "Organizamos o que você já encontra", text: "A equipe reúne informações obtidas no Google, no Google Maps, em indicações, na própria carteira de contatos e nos registros de visitas. Esses dados são organizados em uma ficha por empresa — sem depender de anotações espalhadas, abas abertas ou da memória de quem prospectou." },
  { n: "03", title: "Avaliamos aderência e pontos a confirmar", text: "As informações reunidas são comparadas com os critérios configurados para sua operação: perfil da empresa, atividade, estrutura, presença comercial e dados de contato. O processo também destaca o que está incompleto ou precisa ser confirmado antes de avançar." },
  { n: "04", title: "Você enxerga onde vale aprofundar", text: "As empresas ficam organizadas por prioridade, com os motivos da classificação e as informações que sustentam a análise. Em vez de tratar todos os nomes da lista da mesma maneira, sua equipe consegue decidir onde pesquisar melhor, ligar ou programar uma visita." },
  { n: "05", title: "A decisão continua sendo sua", text: "Você ou sua equipe revisa o contexto, confirma os dados importantes e escolhe o próximo passo: fazer contato, pedir uma indicação, visitar a empresa, acompanhar mais adiante ou não priorizar aquela oportunidade. O LAQESYS organiza a análise; não aborda clientes por conta própria." },
];

export function LaqesysLanding() {
  const register = useServerFn(registerLaqesysInterest);
  const [startedAt, setStartedAt] = useState(0);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  useEffect(() => setStartedAt(Date.now()), []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || status === "success") return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setPending(true);
    setStatus("idle");
    try {
      const result = await register({ data: {
        name: String(data.name ?? ""),
        office: String(data.company ?? ""),
        contact: String(data.contact ?? ""),
        segment: String(data.segment ?? "") as "Energia solar" | "Climatização comercial/industrial" | "Distribuição e fornecedores" | "Outro mercado B2B",
        challenge: String(data.challenge ?? "") as "Organizar informações comerciais" | "Identificar oportunidades" | "Qualificar empresas e contatos" | "Priorizar oportunidades" | "Outro",
        details: String(data.details ?? ""),
        website: String(data.website ?? ""),
        startedAt: Number(data.startedAt),
      } });
      if (!result.ok) {
        console.error("[LAQESYS interest] Server returned ok=false");
        throw new Error("Registration rejected by server");
      }
      setStatus("success");
      form.reset();
    } catch (error) {
      const details = error && typeof error === "object" ? error as { name?: unknown; code?: unknown; status?: unknown } : {};
      console.error("[LAQESYS interest] Client submission failed", {
        errorName: typeof details.name === "string" ? details.name : undefined,
        code: typeof details.code === "string" ? details.code : undefined,
        status: typeof details.status === "number" ? details.status : undefined,
      });
      setStatus("error");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a href="#top" className={styles.brand} aria-label="LAQESYS — início">
          <img src="/images/laqesys-logo-novo.png" alt="LAQESYS — Turn Data Into Decisions" />
        </a>
        <nav className={styles.nav} aria-label="Navegação LAQESYS">
          <a href="#solucao">A solução</a><a href="#funcionamento">Funcionamento</a><a href="#aplicacoes">Aplicações</a><a href="#contato" className={styles.navCta}>Solicitar apresentação <ArrowRight size={15}/></a>
        </nav>
        <a className={styles.mobileCta} href="#contato"><Menu size={19}/><span className="sr-only">Ir para contato</span></a>
      </header>

      <section id="top" className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}><span /> PLATAFORMA DE INTELIGÊNCIA COMERCIAL</span>
          <h1>Transforme dados em <em>decisões comerciais.</em></h1>
          <p className={styles.lead}>Você já prospecta pelo Google, recebe indicações, conversa com clientes e visita empresas. O LAQESYS ajuda a transformar essas informações em uma visão organizada: quais empresas combinam com o perfil que você procura, por que merecem atenção e o que ainda precisa ser confirmado antes de investir seu tempo.</p>
          <div className={styles.heroActions}>
            <a href="#contato" className={styles.primaryButton}>Conheça o LAQESYS <ArrowRight size={18}/></a>
            <a href="#funcionamento" className={styles.secondaryButton}>Entenda como funciona</a>
          </div>
          <div className={styles.heroNote}><ShieldCheck size={16}/> Tecnologia de apoio à decisão. A condução comercial permanece humana.</div>
        </div>
        <div className={styles.heroVisual}>
          <img className={styles.heroPhoto} src="/images/laqesys-solar-final.webp" alt="Gestor de uma empresa de energia solar em uma instalação fotovoltaica, segurando um tablet com indicadores comerciais" />
          <div className={styles.workflowCard}>
            <div className={styles.workflowTop}><span>EXEMPLO DE FLUXO</span><span>ENERGIA SOLAR</span></div>
            <div className={styles.workflowCompany}><div className={styles.companyMark}>A</div><div><strong>Integradora Aurora</strong><small>Empresa fictícia · exemplo ilustrativo</small></div></div>
            <div className={styles.workflowDivider}/>
            <div className={styles.workflowRow}><span>Perfil da empresa</span><strong>Compatível</strong></div>
            <div className={styles.workflowRow}><span>Presença e atividade</span><strong>Identificadas</strong></div>
            <div className={styles.workflowRow}><span>Informações de contato</span><strong>Revisar</strong></div>
            <div className={styles.workflowDivider}/>
            <div className={styles.priorityLabel}>RESULTADO DA ANÁLISE</div>
            <div className={styles.priorityResult}><strong>Prioridade para revisão</strong><span>Há aderência ao perfil, com pontos a confirmar.</span></div>
            <p className={styles.workflowFootnote}>A classificação apoia a análise. A decisão final é da equipe.</p>
          </div>
        </div>
      </section>

      <section id="solucao" className={styles.section}>
        <div className={styles.sectionIntro}><span className={styles.kicker}>A PLATAFORMA</span><h2>Você já prospecta.<br/><em>Agora, com mais contexto.</em></h2><p>Se hoje sua empresa usa Google, Google Maps, contatos de clientes e visitas porta a porta para encontrar novos negócios, não precisa abandonar esses caminhos. O LAQESYS entra como uma camada de organização e inteligência sobre o trabalho de prospecção: reúne o que foi levantado, aplica critérios claros e ajuda a comparar oportunidades.</p></div>
        <div className={styles.benefitGrid}>{benefits.map(({icon:Icon,title,text})=><article className={styles.benefit} key={title}><div className={styles.iconBox}><Icon size={23}/></div><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section id="funcionamento" className={styles.processSection}>
        <div className={styles.sectionIntro}><span className={styles.kicker}>COMO FUNCIONA NA PRÁTICA</span><h2>Da busca por empresas<br/><em>à próxima boa visita.</em></h2><p>Imagine que você administra uma integradora de energia solar. Sua equipe pesquisa empresas no Google e no Maps, recebe nomes por indicação e conhece potenciais clientes durante visitas. O desafio não é apenas encontrar nomes: é entender quais empresas têm mais aderência ao que você vende e onde vale concentrar o esforço comercial.</p></div>
        <p className={styles.photoCaption}>Energia solar, gestão comercial e informação para decisões mais bem direcionadas.</p>
        <div className={styles.steps}>{steps.map(s=><article className={styles.step} key={s.n}><span>{s.n}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></article>)}</div>
        <p className={styles.processNote}>Na prática, o Google, o Maps, as indicações, os contatos da sua carteira e as visitas continuam sendo fontes importantes. As informações precisam ser reunidas e preparadas para análise; a plataforma aplica os critérios configurados e organiza os resultados. O escopo, as fontes e os critérios são definidos conforme cada projeto. O LAQESYS não promete descobrir sozinho todos os potenciais clientes, não substitui a conferência dos dados e não realiza abordagem comercial autônoma.</p>
      </section>

      <section id="aplicacoes" className={styles.section}>
        <div className={styles.sectionIntro}><span className={styles.kicker}>INTELIGÊNCIA ADAPTÁVEL</span><h2>Uma base. <em>Diferentes mercados.</em></h2><p>A arquitetura de qualificação é pensada para receber configurações específicas por segmento, sem limitar a plataforma a uma única indústria.</p></div>
        <div className={styles.marketGrid}>
          <article><Workflow size={25}/><h3>Energia solar</h3><p>Contexto comercial para integradoras estruturadas e operações de venda consultiva.</p><span>SEGMENTO EM VALIDAÇÃO</span></article>
          <article><ChartNoAxesCombined size={25}/><h3>Climatização comercial e industrial</h3><p>Possibilidades de configuração para fornecedores e operações B2B especializadas.</p><span>SEGMENTO EM EXPLORAÇÃO</span></article>
          <article><Network size={25}/><h3>Outros mercados B2B</h3><p>Uma plataforma independente, com critérios ajustáveis às particularidades de cada mercado.</p><span>CONFIGURAÇÃO POR CONTEXTO</span></article>
        </div>
      </section>

      <section className={styles.ctaBand}><div><span className={styles.kicker}>LAQESYS</span><h2>Decisões melhores começam com <em>informação relevante.</em></h2><p>Converse com a Horizonte Fractal sobre o contexto da sua operação.</p></div><a href="#contato" className={styles.primaryButton}>Solicitar apresentação <ArrowRight size={18}/></a></section>

      <section id="contato" className={styles.contactSection}>
        <div className={styles.contactCopy}><span className={styles.kicker}>FALE COM NOSSA EQUIPE</span><h2>Vamos entender o seu <em>desafio comercial.</em></h2><p>Conte um pouco sobre sua empresa e o que gostaria de melhorar. Nossa equipe avaliará o contexto e entrará em contato.</p><div className={styles.contactTrust}><ShieldCheck size={19}/> Seus dados serão utilizados para responder à sua solicitação.</div></div>
        <form className={styles.form} onSubmit={submit} onChange={() => { if (status === "success") setStatus("idle"); }}>
          <div className={styles.formGrid}>
            <label>Seu nome<input name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Nome e sobrenome"/></label>
            <label>Empresa<input name="company" required minLength={2} maxLength={120} autoComplete="organization" placeholder="Nome da empresa"/></label>
            <label className={styles.full}>E-mail ou WhatsApp<input name="contact" required maxLength={254} placeholder="Como podemos falar com você?"/></label>
            <label>Segmento<select name="segment" required defaultValue=""><option value="" disabled>Selecione</option><option>Energia solar</option><option>Climatização comercial/industrial</option><option>Distribuição e fornecedores</option><option>Outro mercado B2B</option></select></label>
            <label>Principal desafio<select name="challenge" required defaultValue=""><option value="" disabled>Selecione</option><option>Organizar informações comerciais</option><option>Identificar oportunidades</option><option>Qualificar empresas e contatos</option><option>Priorizar oportunidades</option><option>Outro</option></select></label>
            <label className={styles.full}>Informações adicionais<textarea name="details" rows={3} maxLength={1000} placeholder="Se quiser, descreva brevemente seu cenário."/></label>
            <div className={styles.honeypot} aria-hidden="true"><label>Não preencher<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
            <input type="hidden" name="startedAt" value={startedAt}/>
          </div>
          <p className={styles.formPrivacy}>Ao enviar, você solicita retorno da Horizonte Fractal sobre o contexto informado. Consulte a <Link to="/privacidade">Política de Privacidade</Link>.</p>
          <button className={styles.primaryButton} type="submit" disabled={pending}>{pending ? "Enviando..." : "Enviar solicitação"} <ArrowRight size={18}/></button>
          {status === "success" && <p className={styles.success} role="status">Solicitação registrada. Nossa equipe entrará em contato.</p>}
          {status === "error" && <p className={styles.error} role="alert">Não foi possível registrar agora. Tente novamente.</p>}
        </form>
      </section>

      <footer className={styles.footer}><a href="#top" className={styles.footerBrand}>LAQESYS</a><span>TURN DATA INTO DECISIONS</span><p>Um produto da <a href="https://horizontefractal.com.br" target="_blank" rel="noopener noreferrer">Horizonte Fractal</a>.</p><small>© {new Date().getFullYear()} Horizonte Fractal. Todos os direitos reservados.</small></footer>
    </main>
  );
}
