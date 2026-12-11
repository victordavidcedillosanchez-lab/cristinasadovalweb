import { ArrowDown } from 'lucide-react';

interface WelcomeHeroProps {
  onExploreClarity: () => void;
}

export function WelcomeHero({ onExploreClarity }: WelcomeHeroProps) {
  return (
    <section
      id="inicio"
      aria-label="Portada de bienvenida"
      className="relative min-h-[calc(100svh-5rem)] bg-[#FFF0F8] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-12 sm:py-16 overflow-hidden border-b border-[#FF0097]/15"
    >
      {/* Subtle butterfly-inspired curved lines in background */}
      <svg
        viewBox="0 0 1440 800"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="animate-butterfly-drift pointer-events-none absolute inset-0 w-full h-full"
      >
        <path
          d="M-40 180C180 60 360 150 420 310C470 440 310 580 120 510"
          stroke="#FF0097"
          strokeOpacity="0.16"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M1480 140C1240 40 1050 150 1010 310C975 450 1150 580 1360 490"
          stroke="#FF0097"
          strokeOpacity="0.16"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M140 720C430 620 1010 620 1300 720"
          stroke="#2D0059"
          strokeOpacity="0.08"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>

      {/* Small floating decorative butterfly clear of center copy */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="animate-butterfly-float pointer-events-none hidden sm:block absolute top-10 right-10 lg:top-14 lg:right-20 w-10 h-10 lg:w-12 lg:h-12 opacity-80"
      >
        <path
          d="M27 33C20 24 16 14 21 10C24 8 27 13 28 21"
          stroke="#FF0097"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M29 34C29 20 35 7 43 9C50 11 49 26 40 33C36 36 33 34 35 31C37 28 43 30 46 35C49 41 44 47 38 44C33 41 29 37 26 35"
          stroke="#FF0097"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 39C25 42 28 46 28 49"
          stroke="#FF0097"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        <div className="animate-logo-fade">
          <img
            src="/assets/aistudio/2_8b3d465a.png"
            alt="Cristina Sandoval Coaching"
            className="w-56 sm:w-72 md:w-80 h-auto object-contain mx-auto"
          />
        </div>

        <h1
          className="animate-hero-up mt-8 sm:mt-10 font-serif text-[clamp(2rem,3.8vw,3.35rem)] leading-[1.12] font-semibold tracking-tight text-[#2D0059] [text-wrap:balance] max-w-2xl"
          style={{ animationDelay: '350ms' }}
        >
          Espacio de coaching ejecutivo y personal para transformar tus metas en camino
        </h1>

        <p
          className="animate-hero-up mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[#2D0059]/80 max-w-xl"
          style={{ animationDelay: '650ms' }}
        >
          Acompañamiento cercano y estratégico para liderar con serenidad, tomar decisiones claras y construir bienestar duradero.
        </p>

        <div
          className="animate-hero-up mt-9 sm:mt-10"
          style={{ animationDelay: '950ms' }}
        >
          <button
            type="button"
            onClick={onExploreClarity}
            className="group inline-flex items-center justify-center gap-3 px-8 py-4 text-sm sm:text-base font-medium text-[#FFFFFF] bg-[#2D0059] border-2 border-[#2D0059] rounded-full hover:bg-[#3A0073] hover:border-[#FF0097] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-14px_rgba(45,0,89,0.45)] active:translate-y-0 active:scale-[0.98] transition-[transform,border-color,background-color,box-shadow] duration-[400ms] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0097]"
          >
            <span>Descubre el proceso</span>
            <ArrowDown
              className="w-4 h-4 text-[#FF0097] transition-transform duration-[400ms] group-hover:translate-y-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
