import { REVIEWS } from '../data/landingData';
import Reveal from './Reveal';

export default function Reviews() {
  const featuredReview = REVIEWS.find((review) => review.featured);
  const secondaryReviews = REVIEWS.filter((review) => !review.featured);

  return (
    <section id="resenas" className="border-b border-border bg-bg-base py-12 sm:py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl tracking-tight text-text-primary sm:text-3xl md:text-4xl lg:text-5xl">
            Qué dicen los dueños que ya ordenaron su gimnasio
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
            Experiencias reales de gimnasios de barrio, centros de musculación y espacios de entrenamiento funcional.
          </p>
        </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-12">
          {featuredReview && (
            <Reveal delay={100} className="lg:col-span-7">
            <blockquote className="flex h-full flex-col justify-between rounded-lg border border-border bg-bg-card p-5 sm:p-7 lg:p-8">
              <p className="text-base leading-relaxed text-text-primary sm:text-lg lg:text-xl">
                "{featuredReview.quote}"
              </p>
              <footer className="mt-6 border-t border-border pt-3 sm:mt-8 sm:pt-4">
                <p className="text-sm font-semibold text-text-primary">{featuredReview.author}</p>
                <p className="text-xs text-text-muted">{featuredReview.gym}</p>
              </footer>
            </blockquote>
            </Reveal>
          )}

          <div className="flex flex-col gap-4 sm:gap-6 lg:col-span-5">
            {secondaryReviews.map((review, index) => (
              <Reveal key={review.author} delay={200 + index * 120} className="flex-1">
              <blockquote
                className="flex h-full flex-1 flex-col justify-between rounded-lg border border-border bg-bg-card p-4 sm:p-6"
              >
                <p className="text-xs leading-relaxed text-text-muted sm:text-sm sm:text-base">
                  "{review.quote}"
                </p>
                <footer className="mt-4 border-t border-border pt-2 sm:mt-5 sm:pt-3">
                  <p className="text-sm font-semibold text-text-primary">{review.author}</p>
                  <p className="text-xs text-text-muted">{review.gym}</p>
                </footer>
              </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
