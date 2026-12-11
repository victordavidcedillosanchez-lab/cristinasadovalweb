import type { SectionId } from './Navbar';

interface FooterProps {
  onNavigateSection: (sectionId: SectionId) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  return (
    <footer className="bg-[#2D0059] text-[#FFFFFF] py-12 sm:py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#FFFFFF]/15">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <img
              src="/assets/aistudio/White__Logo__1__1fc330db.png"
              alt="Cristina Sandoval Coaching"
              className="h-11 sm:h-12 w-auto object-contain self-start sm:self-auto"
            />
            <p className="text-xs sm:text-sm text-[#FFFFFF]/80">
              Coach ejecutiva y personal · Claridad, liderazgo y equilibrio
            </p>
          </div>

          <nav
            aria-label="Navegación pie de página"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-[#FFFFFF]/90"
          >
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('inicio');
              }}
              className="hover:text-[#FF0097] transition-colors duration-[300ms] whitespace-nowrap"
            >
              Inicio
            </a>
            <a
              href="#conoce-mas"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('conoce-mas');
              }}
              className="hover:text-[#FF0097] transition-colors duration-[300ms] whitespace-nowrap"
            >
              Conoce más
            </a>
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('contacto');
              }}
              className="hover:text-[#FF0097] transition-colors duration-[300ms] whitespace-nowrap"
            >
              Contacto
            </a>
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('contacto');
              }}
              className="text-[#FF0097] font-medium hover:underline underline-offset-4 whitespace-nowrap"
            >
              LinkedIn [Enlace pendiente]
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#FFFFFF]/70">
          <p>© 2026 Cristina Sandoval. Todos los derechos reservados.</p>
          <p>
            Marcadores identificados para enlaces externos y métricas editables.
          </p>
        </div>
      </div>
    </footer>
  );
}
