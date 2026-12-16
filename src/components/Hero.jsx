import { Check, Copy, ExternalLink } from "lucide-react";
import { useState } from "react";
import { CONTACT_CONFIG } from "../config/contact";
import Reveal from "./Reveal";

export default function Hero() {
  const [copiedField, setCopiedField] = useState(null);

  async function handleCopy(value, field) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 1800);
    } catch {
      setCopiedField(null);
    }
  }

  return (
    <section className="border-b border-border bg-bg-base">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 md:py-20 lg:px-8">
        <Reveal>
          <h1 className="font-display text-4xl leading-[1.1] tracking-tight text-text-primary sm:text-5xl sm:leading-[0.95] md:text-6xl lg:text-7xl">Dejá de perder plata por cuotas vencidas y planillas desordenadas.</h1>

          <p className="mt-6 text-sm leading-relaxed text-text-muted sm:text-base sm:text-lg">
            Con NexoGim controlás quién ingresa y cuándo, gestionás planes, productos, pagos y asistencias de cada socio, y sabés al instante cómo va tu gimnasio estés donde estés.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-col gap-3 sm:mt-10">
            <a
              href="#planes"
              className="inline-flex w-full items-center justify-center rounded-md bg-brand-primary px-6 py-3.5 text-base font-semibold text-on-brand transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:w-auto"
            >
              Ver planes
            </a>
            <p className="text-xs text-text-muted sm:text-sm">
              1 mes gratis para empezar · La activación se coordina por WhatsApp
            </p>
          </div>
        </Reveal>

        <Reveal delay={240}>
        <div className="mt-10 rounded-lg border border-border bg-bg-card p-4 sm:mt-12 sm:p-5 md:p-6">
          <p className="text-center text-base font-bold uppercase tracking-wide text-text-primary sm:text-lg sm:text-xl">PROBÁ LA DEMO AHORA</p>
          <p className="mt-3 text-xs text-text-muted sm:text-sm">Ingresá a la vista completa del sistema para usar socios, planes y caja sin registrarte.</p>

          <p className="mt-1.5 text-xs text-text-muted sm:text-sm">
            Entrá a{" "}
            <a
              href="https://demo.nexogim.workers.dev/login"
              target="_blank"
              rel="noopener noreferrer"
              className="break-all text-xs font-medium text-brand-primary underline underline-offset-4 transition-colors hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:text-sm"
            >
              https://demo.nexogim.workers.dev/login
            </a>{" "}
            y usá las credenciales de abajo.
          </p>

          <div className="mt-4 space-y-2">
            <div className="flex flex-col gap-2 rounded border border-border bg-bg-base px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-0 sm:py-2">
              <div className="min-w-0">
                <span className="block text-xs text-text-muted sm:text-sm">Usuario</span>
                <code className="text-sm font-medium text-text-primary sm:text-base">{CONTACT_CONFIG.demoCredentials.email}</code>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(CONTACT_CONFIG.demoCredentials.email, "email")}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded border border-border px-3 py-1.5 text-xs font-medium text-text-muted transition-colors hover:border-brand-muted hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:mt-0 sm:px-2.5 sm:py-1 sm:text-sm"
              >
                {copiedField === "email" ? (
                  <>
                    <Check className="h-3 w-3 text-success sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    Copiar
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-col gap-2 rounded border border-border bg-bg-base px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-0 sm:py-2">
              <div className="min-w-0">
                <span className="block text-xs text-text-muted sm:text-sm">Contraseña</span>
                <code className="text-sm font-medium text-text-primary sm:text-base">{CONTACT_CONFIG.demoCredentials.password}</code>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(CONTACT_CONFIG.demoCredentials.password, "password")}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded border border-border px-3 py-1.5 text-xs font-medium text-text-muted transition-colors hover:border-brand-muted hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:mt-0 sm:px-2.5 sm:py-1 sm:text-sm"
              >
                {copiedField === "password" ? (
                  <>
                    <Check className="h-3 w-3 text-success sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    Copiar
                  </>
                )}
              </button>
            </div>
          </div>

          <a
            href={CONTACT_CONFIG.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-primary px-6 py-3.5 text-base font-semibold text-on-brand transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:text-lg"
          >
            Ver demo
            <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </a>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
