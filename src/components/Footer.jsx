import { Mail, MessageCircle } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppDirectUrl } from '../config/contact';
import Reveal from './Reveal';

function InstagramIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  const socialLinks = [
    {
      label: 'Instagram',
      href: CONTACT_CONFIG.instagramUrl,
      icon: InstagramIcon,
      external: true,
    },
    {
      label: 'WhatsApp',
      href: getWhatsAppDirectUrl(),
      icon: MessageCircle,
      external: true,
    },
    {
      label: 'Gmail',
      href: `mailto:${CONTACT_CONFIG.gmailAddress}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'LinkedIn',
      href: CONTACT_CONFIG.linkedinUrl,
      icon: LinkedinIcon,
      external: true,
    },
  ];

  return (
    <footer className="bg-bg-base py-8 sm:py-12">
      <Reveal>
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:gap-8 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <span className="font-display text-2xl tracking-wide text-text-primary sm:text-3xl">NexoGim</span>
          <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-text-muted sm:mt-2 sm:text-sm">
            Control de ingresos, cuotas, productos y asistencias para gimnasios, en tiempo real.
          </p>
        </div>

        <nav aria-label="Canales de contacto" className="flex flex-wrap items-center gap-2 sm:gap-3">
          {socialLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg-card px-3 py-2 text-xs font-medium text-text-primary transition-colors hover:border-brand-primary hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
              >
                <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
      </Reveal>

      <div className="mx-auto mt-6 max-w-6xl border-t border-border px-4 pt-4 sm:mt-10 sm:pt-6 sm:px-6 lg:px-8">
        <p className="text-[10px] text-text-muted sm:text-xs">
          © {new Date().getFullYear()} NexoGim. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
