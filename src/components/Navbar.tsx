import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onSelectSession: (topic?: string) => void;
}

export function Navbar({ onSelectSession }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleActionClick = () => {
    setMobileOpen(false);
    onSelectSession('Sesión inicial');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#2D0059]/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6 sm:gap-8">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#inicio');
          }}
          aria-label="Cristina Sandoval Coaching - Ir al inicio"
          className="flex items-center shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF0097] rounded-lg"
        >
          <img
            src="/assets/aistudio/1_58755fe5.png"
            alt="Cristina Sandoval Coaching"
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#2D0059]"
        >
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#inicio');
            }}
            className="hover:text-[#FF0097] hover:underline decoration-[#FF0097] underline-offset-8 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF0097]"
          >
            Inicio
          </a>
          <a
            href="#conoce-mas"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#conoce-mas');
            }}
            className="hover:text-[#FF0097] hover:underline decoration-[#FF0097] underline-offset-8 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF0097]"
          >
            Conoce más
          </a>
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contacto');
            }}
            className="hover:text-[#FF0097] hover:underline decoration-[#FF0097] underline-offset-8 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF0097]"
          >
            Contacto
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleActionClick}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-[#FFFFFF] bg-[#2D0059] border-2 border-[#2D0059] rounded-full hover:border-[#FF0097] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0097]"
          >
            Agenda tu primera sesión
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#2D0059] hover:bg-[#FFF0F8] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0097]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5 text-[#FF0097]" />
            ) : (
              <Menu className="w-5 h-5 text-[#2D0059]" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#2D0059]/10 bg-[#FFFFFF] px-4 py-5 space-y-3">
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#inicio');
              }}
              className="py-2.5 px-4 text-base font-medium text-[#2D0059] rounded-full hover:bg-[#FFF0F8] transition-colors"
            >
              Inicio
            </a>
            <a
              href="#conoce-mas"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#conoce-mas');
              }}
              className="py-2.5 px-4 text-base font-medium text-[#2D0059] rounded-full hover:bg-[#FFF0F8] transition-colors"
            >
              Conoce más
            </a>
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contacto');
              }}
              className="py-2.5 px-4 text-base font-medium text-[#2D0059] rounded-full hover:bg-[#FFF0F8] transition-colors"
            >
              Contacto
            </a>
          </nav>
          <div className="pt-3 border-t border-[#2D0059]/10">
            <button
              type="button"
              onClick={handleActionClick}
              className="w-full py-3 px-6 text-sm font-medium text-[#FFFFFF] bg-[#2D0059] border-2 border-[#2D0059] rounded-full hover:border-[#FF0097] transition-colors cursor-pointer"
            >
              Agenda tu primera sesión
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
