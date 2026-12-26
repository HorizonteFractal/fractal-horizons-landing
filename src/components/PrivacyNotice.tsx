import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";

const NOTICE_KEY = "hf-privacy-notice-dismissed";

export function PrivacyNotice() {
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    try {
      setDismissed(window.localStorage.getItem(NOTICE_KEY) === "1");
    } catch {
      setDismissed(false);
    }
  }, []);

  const dismiss = () => {
    try {
      window.localStorage.setItem(NOTICE_KEY, "1");
    } catch {
      // The notice can still be dismissed for the current render if storage is unavailable.
    }
    setDismissed(true);
  };

  const isEmbedded = typeof window !== "undefined" && window.self !== window.top;
  if (dismissed || isEmbedded) return null;

  return (
    <aside
      aria-label="Aviso de privacidade"
      className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-3xl rounded-xl border border-border bg-background/95 p-4 text-foreground shadow-2xl backdrop-blur md:inset-x-6 md:bottom-6 md:p-5"
      role="region"
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">Privacidade e cookies</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Este site utiliza ferramentas de análise de visitas e serviços de terceiros.
            Alguns recursos podem utilizar cookies ou tecnologias semelhantes para funcionar.
            Consulte a Política de Privacidade para saber quais informações são tratadas e como.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              to="/privacidade"
              className="text-sm font-medium underline underline-offset-4 hover:text-primary"
            >
              Política de Privacidade
            </Link>
            <button
              type="button"
              onClick={dismiss}
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Entendi
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Fechar aviso"
          className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
