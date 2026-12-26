import { ArrowRight, ExternalLink, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28"
    >
      <div className="absolute inset-0 -z-20" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.78 0.13 82 / 0.22), oklch(0.78 0.13 82 / 0.06) 45%, transparent 75%)",
          }}
        />
        <div
          className="hero-orb hero-orb-1"
          style={{
            position: "absolute",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, oklch(0.78 0.13 82 / 0.12), transparent 70%)",
            top: "-5%",
            left: "-10%",
            filter: "blur(80px)",
            animation: "floatOrb1 18s ease-in-out infinite",
          }}
        />
        <div
          className="hero-orb hero-orb-2"
          style={{
            position: "absolute",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, oklch(0.55 0.08 80 / 0.10), transparent 70%)",
            top: "20%",
            right: "-8%",
            filter: "blur(70px)",
            animation: "floatOrb2 22s ease-in-out infinite",
          }}
        />
      </div>
      <div className="absolute inset-0 -z-10 grid-pattern" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-10 flex w-fit animate-fade-up items-center gap-2.5 rounded-full glass px-5 py-2 text-xs font-medium text-muted-foreground">
          <img
            src="/horizonte-fractal-logo.png"
            alt=""
            aria-hidden="true"
            width={16}
            height={16}
            loading="eager"
            decoding="async"
            className="h-4 w-4 rounded-sm"
          />
          <span className="text-foreground/80">
            Tecnologia aplicada aos desafios do seu negócio
          </span>
        </div>

        <h1 className="animate-fade-up text-center font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          Sua empresa no <span className="text-gradient">próximo nível</span>
        </h1>

        <p
          className="animate-fade-up mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl"
          style={{ animationDelay: "0.1s" }}
        >
          Desenvolvemos soluções digitais para negócios: da presença online ao
          software sob medida, da inteligência artificial à automação.
          Tecnologia aplicada às necessidades da sua empresa.
        </p>

        <div
          className="animate-fade-up mt-9 flex flex-wrap items-center justify-center gap-3"
          style={{ animationDelay: "0.2s" }}
        >
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-sunset px-7 py-3.5 text-sm font-semibold text-primary-foreground glow transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="h-4 w-4" />
            Quero acelerar meu negócio
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#projetos"
            className="group inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-white/5"
          >
            Conhecer projetos
            <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
