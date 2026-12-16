import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FAQS } from '../data/landingData';
import Reveal from './Reveal';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.replace(/<[^>]+>/g, ""),
      },
    })),
  };

  return (
    <section id="preguntas" className="border-b border-border bg-bg-base py-12 sm:py-16 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl tracking-tight text-text-primary sm:text-3xl md:text-4xl lg:text-5xl">
            Preguntas frecuentes
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
            Respuestas directas sobre cómo funciona NexoGim en tu local y cómo contratarlo.
          </p>
        </div>
        </Reveal>

        <Reveal delay={120}>
        <div className="mt-8 divide-y divide-border border-y border-border sm:mt-10">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div key={item.question}>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-3 py-4 text-left text-sm font-medium text-text-primary transition-colors hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:gap-4 sm:py-5 sm:text-base md:text-lg"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-text-muted transition-transform duration-200 sm:h-5 sm:w-5 ${
                      isOpen ? 'rotate-180 text-brand-primary' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div id={panelId} role="region" aria-labelledby={buttonId} className="pb-4 pr-6 sm:pb-5 sm:pr-8">
                    <p className="text-xs leading-relaxed text-text-muted sm:text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: item.answer }} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
        </Reveal>
      </div>
    </section>
  );
}
