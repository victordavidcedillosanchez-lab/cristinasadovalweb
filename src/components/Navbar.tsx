import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export type SectionId = 'inicio' | 'conoce-mas' | 'contacto';

interface NavbarProps {
  activeSection: SectionId;
  onNavigateSection: (sectionId: SectionId) => void;
  onSelectSession: (topic?: string) => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'conoce-mas', label: 'Conoce más' },
  { id: 'contacto', label: 'Contacto' },
];

export function Navbar({
  activeSection,
  onNavigateSection,
  onSelectSession,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (sectionId: SectionId) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  const handleActionClick = () => {
    setMobileOpen(false);
    onSelectSession('Sesión inicial');
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-sm border-b transition-[box-shadow,border-color] duration-[400ms] ${
        isScrolled
          ? 'border-[#2D0059]/15 shadow-[0_6px_22px_-12px_rgba(45,0,89,0.22)]'
          : 'border-[#2D0059]/10 shadow-none'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6 sm:gap-8">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('inicio');
          }}
          aria-label="Cristina Sandoval Coaching - Ir al inicio"
          className="animate-logo-fade flex items-center shrink-0 py-1 transition-transform duration-[300ms] hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF0097] rounded-lg"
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
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1.5 transition-colors duration-[300ms] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF0097] ${
                  isActive ? 'text-[#FF0097]' : 'text-[#2D0059] hover:text-[#FF0097]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#FF0097] origin-center transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleActionClick}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-[#FFFFFF] bg-[#2D0059] border-2 border-[#2D0059] rounded-full hover:bg-[#3A0073] hover:border-[#FF0097] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-[transform,border-color,background-color] duration-[400ms] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0097]"
          >
            Agenda tu primera sesión
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#2D0059] hover:bg-[#FFF0F8] active:scale-95 transition-[transform,background-color] duration-[300ms] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0097]"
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
        <div className="animate-panel-in md:hidden border-t border-[#2D0059]/10 bg-[#FFFFFF] px-4 py-5 space-y-3">
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`py-2.5 px-4 text-base font-medium rounded-full transition-colors ${
                    isActive
                      ? 'bg-[#FFF0F8] text-[#FF0097]'
                      : 'text-[#2D0059] hover:bg-[#FFF0F8]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="pt-3 border-t border-[#2D0059]/10">
            <button
              type="button"
              onClick={handleActionClick}
              className="w-full py-3 px-6 text-sm font-medium text-[#FFFFFF] bg-[#2D0059] border-2 border-[#2D0059] rounded-full hover:bg-[#3A0073] hover:border-[#FF0097] active:scale-[0.98] transition-[transform,border-color,background-color] cursor-pointer"
            >
              Agenda tu primera sesión
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
