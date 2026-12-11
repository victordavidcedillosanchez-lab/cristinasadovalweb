import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface HeroSectionProps {
  onBookSession: () => void;
  onLearnMore: () => void;
}

const BENEFITS = [
  {
    index: '01.',
    title: 'Claridad en tus objetivos',
    description:
      'Ordena tus prioridades reales y traza un plan accionable acorde a tu etapa profesional y personal.',
  },
  {
    index: '02.',
    title: 'Decisiones con seguridad',
    description:
      'Evalúa escenarios complejos con criterio sereno para actuar con firmeza en momentos clave.',
  },
  {
    index: '03.',
    title: 'Liderazgo auténtico',
    description:
      'Fortalece tu presencia directiva y tu capacidad de influencia desde tus propios valores.',
  },
  {
    index: '04.',
    title: 'Productividad y bienestar',
    description:
      'Construye ritmos de trabajo sostenibles que protejan tu foco, tu energía y tu equilibrio diario.',
  },
];

export function HeroSection({ onBookSession, onLearnMore }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative bg-[#FFFFFF] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center py-2">
            <div
              className="animate-hero-up flex items-center gap-3 mb-4"
              style={{ animationDelay: '300ms' }}
            >
              <span className="h-[1.5px] w-7 bg-[#FF0097] rounded-full" aria-hidden="true" />
              <p className="text-sm font-semibold tracking-wide text-[#FF0097]">
                Encuentra claridad y propósito
              </p>
            </div>

            <h1
              className="animate-hero-up font-serif text-[clamp(2.6rem,4.6vw,4.25rem)] leading-[1.06] font-semibold tracking-tight text-[#2D0059] [text-wrap:balance] max-w-2xl"
              style={{ animationDelay: '520ms' }}
            >
              Tu próximo paso empieza aquí
            </h1>

            <p
              className="animate-hero-up mt-6 text-base sm:text-lg leading-relaxed text-[#2D0059]/80 max-w-xl"
              style={{ animationDelay: '760ms' }}
            >
              Coaching personal y profesional para avanzar con confianza y equilibrio.
            </p>

            <div
              className="animate-hero-up mt-9 flex flex-wrap items-center gap-5"
              style={{ animationDelay: '1000ms' }}
            >
              <button
                type="button"
                onClick={onBookSession}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-medium text-[#FFFFFF] bg-[#2D0059] border-2 border-[#2D0059] rounded-full hover:bg-[#3A0073] hover:border-[#FF0097] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-12px_rgba(45,0,89,0.45)] active:translate-y-0 active:scale-[0.98] transition-[transform,border-color,background-color,box-shadow] duration-[400ms] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0097]"
              >
                <span>Agenda tu primera sesión</span>
                <ArrowRight
                  className="w-4 h-4 text-[#FF0097] transition-transform duration-[400ms] group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onLearnMore}
                className="inline-flex items-center justify-center px-3 py-3 text-sm sm:text-base font-medium text-[#2D0059] hover:text-[#FF0097] hover:-translate-y-0.5 underline decoration-[#FF0097]/70 underline-offset-8 transition-[transform,color] duration-[400ms] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0097]"
              >
                Conoce mi enfoque
              </button>
            </div>

            <div
              className="animate-hero-up mt-10 pt-6 border-t border-[#2D0059]/10 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-[#2D0059]/75"
              style={{ animationDelay: '1200ms' }}
            >
              <span>Coaching ejecutivo y personal</span>
              <span aria-hidden="true" className="text-[#FF0097] font-semibold">
                ·
              </span>
              <span>Sesiones presenciales y online</span>
              <span aria-hidden="true" className="text-[#FF0097] font-semibold">
                ·
              </span>
              <span>Procesos confidenciales 1:1</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="animate-hero-portrait relative h-full min-h-[390px] sm:min-h-[460px] rounded-3xl bg-[#FFF0F8] border border-[#FF0097]/20 overflow-hidden flex items-end justify-center pt-8 px-4">
              {/* Subtle butterfly-inspired curved wing contours */}
              <svg
                viewBox="0 0 400 460"
                fill="none"
                aria-hidden="true"
                className="animate-butterfly-drift pointer-events-none absolute inset-0 w-full h-full"
              >
                <path
                  d="M45 140C105 55 210 65 235 165C255 245 170 315 100 285"
                  stroke="#FF0097"
                  strokeOpacity="0.22"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M360 110C295 45 215 95 235 185C250 250 325 270 370 220"
                  stroke="#FF0097"
                  strokeOpacity="0.18"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M30 350C125 320 275 320 370 355"
                  stroke="#2D0059"
                  strokeOpacity="0.08"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
              </svg>

              {/* Small decorative butterfly inspired by the brand logo, floating clearly away from text */}
              <svg
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
                className="animate-butterfly-float pointer-events-none absolute top-6 right-6 sm:top-7 sm:right-8 w-10 h-10 sm:w-11 sm:h-11 z-20"
              >
                <path
                  d="M27 33C20 24 16 14 21 10C24 8 27 13 28 21"
                  stroke="#FF0097"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M29 34C29 20 35 7 43 9C50 11 49 26 40 33C36 36 33 34 35 31C37 28 43 30 46 35C49 41 44 47 38 44C33 41 29 37 26 35"
                  stroke="#FF0097"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M22 39C25 42 28 46 28 49"
                  stroke="#FF0097"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>

              <img
                src="/assets/aistudio/Black_and_White_Initials_elegant_cursive_logo__1__1f04d9d8.png"
                alt="Cristina Sandoval, coach ejecutiva y personal"
                className="relative z-10 w-full max-w-[380px] lg:max-w-full max-h-[455px] object-contain object-bottom"
              />
            </figure>
          </div>
        </div>

        <div className="mt-16 sm:mt-20 pt-12 border-t border-[#2D0059]/10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#FF0097]">
                  Beneficios del proceso
                </p>
                <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#2D0059]">
                  Qué trabajamos en cada etapa
                </h2>
              </div>
              <p className="text-sm text-[#2D0059]/75 max-w-md">
                Un acompañamiento práctico orientado a resultados visibles en tu liderazgo y bienestar cotidiano.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#2D0059]/10">
            {BENEFITS.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 180}
                className={`${idx > 0 ? 'lg:pl-8' : ''} ${idx < BENEFITS.length - 1 ? 'lg:pr-8' : ''}`}
              >
                <span className="text-xs font-semibold tabular-nums text-[#FF0097]">
                  {item.index}
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#2D0059]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#2D0059]/80">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
