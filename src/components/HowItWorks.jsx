import { HOW_IT_WORKS_STEPS, PROBLEMS_SOLVED } from '../data/landingData';
import Reveal from './Reveal';

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="border-b border-border bg-bg-base py-12 sm:py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl tracking-tight text-text-primary sm:text-3xl md:text-4xl lg:text-5xl">
            Qué resuelve en tu gimnasio y cómo funciona
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
            Reemplaza cuadernos, planillas separadas y mensajes sueltos por un control claro en recepción y en tu celular.
          </p>
        </div>
        </Reveal>

        <Reveal delay={120}>
        <div className="mt-8 sm:mt-10 divide-y divide-border border-y border-border">
          {PROBLEMS_SOLVED.map((item) => (
            <div
              key={item.problem}
              className="grid gap-3 py-4 sm:gap-4 sm:py-6 md:grid-cols-2 md:gap-10 md:py-7"
            >
              <div>
                <p className="text-[10px] font-semibold text-danger sm:text-xs">Lo que pasa hoy</p>
                <p className="mt-1.5 text-sm leading-relaxed text-text-muted sm:text-base">{item.problem}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold text-brand-primary sm:text-xs">Cómo lo resuelve NexoGim</p>
                <p className="mt-1.5 text-sm leading-relaxed text-text-primary sm:text-base">{item.solution}</p>
              </div>
            </div>
          ))}
        </div>
        </Reveal>

        <div className="mt-10 sm:mt-14">
          <Reveal>
          <h3 className="font-display text-xl tracking-tight text-text-primary sm:text-2xl md:text-3xl lg:text-4xl">
            Cómo empezás en tres pasos
          </h3>
          </Reveal>
          <ol className="mt-4 grid gap-4 sm:mt-6 sm:gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item, index) => (
              <Reveal key={item.step} as="li" delay={index * 120} className="h-full">
              <div
                className="flex h-full flex-col justify-between rounded-lg border border-border bg-bg-card p-4 sm:p-6"
              >
                <div>
                  <span className="font-display text-3xl leading-none text-brand-primary sm:text-4xl">
                    {item.step}
                  </span>
                  <h4 className="mt-3 text-base font-semibold text-text-primary sm:mt-4 sm:text-lg">{item.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-text-muted sm:mt-2 sm:text-sm">{item.description}</p>
                </div>
              </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
