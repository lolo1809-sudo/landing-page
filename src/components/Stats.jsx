import { STATS } from '../data/landingData';
import Reveal from './Reveal';

export default function Stats() {
  return (
    <section aria-label="Estadísticas de uso" className="border-b border-border bg-bg-card py-10 sm:py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 100}>
              <div className="border-l-2 border-brand-primary pl-4 sm:pl-5">
                <p className="font-display text-3xl leading-none text-text-primary sm:text-4xl md:text-5xl lg:text-6xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-text-muted sm:mt-2 sm:text-sm">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
