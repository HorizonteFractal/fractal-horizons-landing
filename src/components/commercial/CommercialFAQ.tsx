import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { DELIVERY_TERMS } from "@/lib/commercial-offer";

export function CommercialFAQ() {
  return (
    <section id="duvidas" className="border-t border-border/60 py-24 md:py-32" aria-labelledby="faq-title">
      <div className="mx-auto max-w-3xl px-6">
        <p className="text-center text-xs font-medium uppercase text-brand-orange">DÚVIDAS FREQUENTES</p>
        <h2 id="faq-title" className="mt-3 text-center font-display text-4xl font-semibold md:text-5xl">Antes de colocar seu escritório no ar.</h2>
        <Accordion type="single" collapsible className="mt-10">
          <AccordionItem value="prazo">
            <AccordionTrigger className="gap-4 text-base">Quando começa o prazo de entrega?</AccordionTrigger>
            <AccordionContent className="leading-relaxed text-muted-foreground">O prazo é de até {DELIVERY_TERMS.businessDays} dias úteis, contado a partir do recebimento da logo, dos textos e das imagens para o site.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="materiais">
            <AccordionTrigger className="gap-4 text-base">Quais materiais preciso enviar?</AccordionTrigger>
            <AccordionContent className="leading-relaxed text-muted-foreground">Você fornece a logo, os textos e as imagens do advogado ou escritório. Nos textos, apresente suas áreas de atuação e as informações de atendimento que deseja publicar.</AccordionContent>
          </AccordionItem>
          {/* PREENCHER: domínio e hospedagem — confirmar inclusão, titularidade, contratação, custos e renovação antes de ativar o item abaixo.
          <AccordionItem value="dominio"><AccordionTrigger>Domínio e hospedagem estão incluídos?</AccordionTrigger><AccordionContent>Resposta real sobre domínio e hospedagem.</AccordionContent></AccordionItem>
          */}
          {/* PREENCHER: formas de pagamento — confirmar opções e condições antes de ativar.
          <AccordionItem value="pagamento"><AccordionTrigger>Quais são as formas de pagamento?</AccordionTrigger><AccordionContent>Condições reais de pagamento.</AccordionContent></AccordionItem>
          */}
          {/* PREENCHER: número de revisões por plano e limites dos ajustes.
          <AccordionItem value="revisoes"><AccordionTrigger>Quantas revisões estão incluídas?</AccordionTrigger><AccordionContent>Quantidade e escopo reais por plano.</AccordionContent></AccordionItem>
          */}
          {/* PREENCHER: suporte pós-entrega — duração, canais, escopo e possíveis custos.
          <AccordionItem value="suporte"><AccordionTrigger>Como funciona o suporte pós-entrega?</AccordionTrigger><AccordionContent>Condições reais de suporte.</AccordionContent></AccordionItem>
          */}
          {/* PREENCHER: propriedade do site — direitos, acesso, arquivos e transferência.
          <AccordionItem value="propriedade"><AccordionTrigger>O site será de minha propriedade?</AccordionTrigger><AccordionContent>Condições reais de propriedade e acesso.</AccordionContent></AccordionItem>
          */}
          {/* PREENCHER: garantia — confirmar se existe, prazo, cobertura e condições; não prometer resultados.
          <AccordionItem value="garantia"><AccordionTrigger>Existe alguma garantia?</AccordionTrigger><AccordionContent>Condições reais, se houver garantia.</AccordionContent></AccordionItem>
          */}
        </Accordion>
      </div>
    </section>
  );
}