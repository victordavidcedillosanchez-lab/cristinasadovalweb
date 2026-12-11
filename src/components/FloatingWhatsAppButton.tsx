import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';

interface FloatingWhatsAppButtonProps {
  onNavigateToContact: () => void;
}

export function FloatingWhatsAppButton({
  onNavigateToContact,
}: FloatingWhatsAppButtonProps) {
  const [openNotice, setOpenNotice] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex flex-col items-end gap-3">
      {openNotice && (
        <div
          role="status"
          className="animate-panel-in w-72 sm:w-80 rounded-2xl bg-[#FFFFFF] border border-[#FF0097]/35 shadow-[0_18px_36px_-14px_rgba(45,0,89,0.28)] p-4 text-left"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-semibold text-[#2D0059]">
              Contacto por WhatsApp
            </p>
            <button
              type="button"
              onClick={() => setOpenNotice(false)}
              aria-label="Cerrar aviso de WhatsApp"
              className="p-1 rounded-full text-[#2D0059]/60 hover:text-[#FF0097] hover:bg-[#FFF0F8] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-1.5 text-xs text-[#2D0059]/80 leading-relaxed">
            [ Marcador de enlace: reemplaza &ldquo;https://wa.me/520000000000&rdquo; por el número oficial de WhatsApp de Cristina Sandoval. ]
          </p>
          <button
            type="button"
            onClick={() => {
              setOpenNotice(false);
              onNavigateToContact();
            }}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF0097] hover:text-[#2D0059] transition-colors cursor-pointer"
          >
            <span>Ir al formulario de contacto</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpenNotice((prev) => !prev)}
        aria-expanded={openNotice}
        aria-label="Contactar por WhatsApp"
        className="group inline-flex items-center justify-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#2D0059] text-[#FFFFFF] border-2 border-[#2D0059] hover:bg-[#3A0073] hover:border-[#FF0097] hover:-translate-y-0.5 shadow-[0_12px_28px_-10px_rgba(45,0,89,0.45)] active:translate-y-0 active:scale-[0.97] transition-[transform,border-color,background-color,box-shadow] duration-[300ms] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0097]"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5 text-[#FF0097] shrink-0"
          aria-hidden="true"
        >
          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
        <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">
          WhatsApp
        </span>
      </button>
    </div>
  );
}
