import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function CommercialFAQ() {
  return (
    <section id="duvidas" className="border-t border-border/60 py-24 md:py-32" aria-labelledby="faq-title">
      <div className="mx-auto max-w-3xl px-6">
        <p className="text-center text-xs font-medium uppercase text-brand-orange">DÚVIDAS FREQUENTES</p>
        <h2 id="faq-title" className="mt-3 text-center font-display text-4xl font-semibold md:text-5xl">Antes de colocar seu escritório no ar.</h2>
        <Accordion type="single" collapsible className="mt-10">
          <AccordionItem value="materiais">
            <AccordionTrigger className="gap-4 text-base">Quais materiais preciso enviar?</AccordionTrigger>
            <AccordionContent className="leading-relaxed text-muted-foreground">No Site Essencial, você fornece foto, nome, número da OAB e biografia. Também alinhamos as informações sobre as áreas de atuação e os diferenciais que deseja apresentar.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="escopo">
            <AccordionTrigger className="gap-4 text-base">O que muda entre os planos?</AccordionTrigger>
            <AccordionContent className="leading-relaxed text-muted-foreground">O Essencial inclui até 6 áreas de atuação e 3 diferenciais. O Profissional amplia para até 8 áreas e 5 diferenciais e acrescenta processo em 4 etapas, FAQ com até 8 perguntas, integração com Google Maps e duas atualizações de conteúdo durante o primeiro ano.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="conteudo">
            <AccordionTrigger className="gap-4 text-base">Quem fornece e aprova o conteúdo jurídico?</AccordionTrigger>
            <AccordionContent className="leading-relaxed text-muted-foreground">O advogado ou escritório fornece e aprova as informações profissionais e o conteúdo jurídico antes da publicação. A apresentação deve observar as regras aplicáveis à publicidade na advocacia.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
