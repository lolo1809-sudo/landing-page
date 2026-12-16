import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CONTACT_CONFIG } from '../config/contact';

const NAV_LINKS = [
  { label: 'Qué resuelve', href: '#como-funciona' },
  { label: 'Planes', href: '#planes' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Preguntas', href: '#preguntas' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="fixed top-0 left-0 right-0 z-40 border-b border-border bg-bg-base/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="font-display text-3xl tracking-wide text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
        >
          NexoGim
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-text-muted transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={CONTACT_CONFIG.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md px-3 py-2 text-sm font-medium text-text-muted transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            Ver demo
          </a>
          <a
            href="#planes"
            className="rounded-md bg-brand-primary px-4 py-2 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            Ver planes
          </a>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setOpen((prev) => !prev);
          }}
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          className="inline-flex items-center justify-center rounded-md border border-border p-2 text-text-primary md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-bg-base px-4 py-4 md:hidden">
          <nav aria-label="Menú móvil" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 text-base font-medium text-text-muted hover:text-text-primary"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
              <a
                href="#planes"
                onClick={() => setOpen(false)}
                className="rounded-md bg-brand-primary px-4 py-2.5 text-center text-sm font-semibold text-on-brand hover:bg-brand-hover"
              >
                Ver planes
              </a>
              <a
                href={CONTACT_CONFIG.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="rounded-md border border-border px-4 py-2.5 text-center text-sm font-medium text-text-muted hover:text-text-primary"
              >
                Ver demo
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
