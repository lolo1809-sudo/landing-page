import { Check, MessageCircle } from 'lucide-react';
import { getWhatsAppPlanUrl } from '../config/contact';
import { PLANS, SYSTEM_INCLUDES } from '../data/landingData';
import Reveal from './Reveal';

export default function Plans() {
  return (
    <section id="planes" className="border-b border-border bg-bg-base py-12 md:py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl tracking-tight text-text-primary sm:text-3xl md:text-4xl lg:text-5xl">
              Elegí tu plan y activá NexoGim hoy
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
              Cualquier plan ofrece el servicio completo del sistema, tanto para el socio como para el dueño.
            </p>
          </div>
        </div>
        </Reveal>

        <Reveal delay={100}>
        <ul className="mt-6 grid gap-3 border-y border-border py-5 sm:grid-cols-2 lg:grid-cols-4">
          {SYSTEM_INCLUDES.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-xs text-text-primary sm:gap-2.5 sm:text-sm">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-primary sm:h-4 sm:w-4" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 120} className="h-full">
            <article
              className={`flex h-full flex-col justify-between rounded-lg border p-4 sm:p-6 ${
                plan.featured
                  ? 'border-brand-primary bg-bg-card'
                  : 'border-border bg-bg-card'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-text-primary sm:text-lg">{plan.name}</h3>
                  {plan.badge && (
                    <span className="rounded bg-brand-primary px-1.5 py-0.5 text-xs font-semibold text-on-brand sm:px-2">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div className="mt-4 sm:mt-5">
                  <p className="font-display text-3xl leading-none text-text-primary sm:text-4xl md:text-5xl">
                    {plan.price}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-brand-primary sm:text-sm">{plan.period}</p>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-text-muted sm:mt-4 sm:text-sm">{plan.description}</p>
              </div>

              <a
                href={getWhatsAppPlanUrl(plan.name)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md px-3 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:mt-8 sm:px-4 sm:py-3 sm:text-sm ${
                  plan.featured
                    ? 'bg-brand-primary text-on-brand hover:bg-brand-hover'
                    : 'border border-border bg-bg-base text-text-primary hover:border-brand-primary hover:text-brand-primary'
                }`}
              >
                <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                {plan.ctaLabel}
              </a>
            </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
        <p className="mt-8 text-center text-xs leading-relaxed text-text-muted sm:mt-10 sm:text-sm">
          Todos los planes se activan por WhatsApp: escribinos, te damos de alta y te acompañamos con la carga inicial.
        </p>
        </Reveal>
      </div>
    </section>
  );
}
