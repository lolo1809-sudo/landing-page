import { ExternalLink, MessageCircle } from "lucide-react";
import { CONTACT_CONFIG, getWhatsAppDirectUrl } from "../config/contact";
import Reveal from "./Reveal";

export default function FinalCta() {
  return (
    <section className="border-b border-border bg-bg-card py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-2xl leading-tight tracking-tight text-text-primary sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
            ¿Listo para ordenar la caja y los socios de tu gimnasio?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base md:text-lg lg:text-base">
            Escribinos por WhatsApp con el plan que quieras y te damos de alta. Si preferís, primero recorré la demo con las credenciales de arriba.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4 lg:gap-6">
            <a
              href={getWhatsAppDirectUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-primary px-5 py-3 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:w-auto sm:px-6 sm:py-3.5 sm:text-base lg:px-8 lg:py-4"
            >
              <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              Activar mi mes gratis
            </a>
            <a
              href={CONTACT_CONFIG.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border bg-bg-base px-5 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-brand-primary hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:w-auto sm:px-6 sm:py-3.5 sm:text-base lg:px-8 lg:py-4"
            >
              <ExternalLink className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              Probar la demo
            </a>
          </div>
          <p className="mt-3 text-xs text-text-muted sm:mt-4 sm:text-sm md:text-base">
            El primer mes es gratis · La activación se coordina por WhatsApp
          </p>
        </Reveal>
      </div>
    </section>
  );
}
