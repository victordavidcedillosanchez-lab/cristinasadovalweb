import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface AboutServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

const SERVICES = [
  {
    index: '01.',
    name: 'Asesoramiento',
    tagline: 'Soluciones a retos concretos',
    description:
      'Sesiones focalizadas para destrabar decisiones estratégicas, preparar conversaciones difíciles o transitar un cambio de rol con un plan claro.',
    format: 'Sesiones individuales de 60 min · Enfoque puntual',
  },
  {
    index: '02.',
    name: 'Coaching de equipos',
    tagline: 'Comunicación y colaboración',
    description:
      'Acompañamiento grupal para equipos directivos y áreas clave que necesitan alinear prioridades, fortalecer acuerdos y elevar la confianza operativa.',
    format: 'Talleres y seguimiento grupal · Presencial u online',
  },
  {
    index: '03.',
    name: 'Mentorías',
    tagline: 'Orientación y apoyo continuo',
    description:
      'Proceso sostenido en el tiempo para consolidar hábitos de liderazgo, revisar avances mensuales y mantener el foco sin descuidar tu bienestar.',
    format: 'Programas de 3 a 6 meses · Seguimiento continuo',
  },
];

export function AboutServicesSection({ onSelectService }: AboutServicesSectionProps) {
  return (
    <section id="conoce-mas" className="bg-[#FFFFFF] py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <Reveal variant="scale" className="lg:col-span-5">
            <div className="relative h-full rounded-3xl bg-[#FFF0F8] border border-[#FF0097]/20 p-7 sm:p-9 flex flex-col justify-between overflow-hidden">
              <svg
                viewBox="0 0 360 120"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -right-6 w-64 opacity-25"
              >
                <path
                  d="M20 90C95 25 205 15 340 65"
                  stroke="#FF0097"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>

              <div className="relative z-10 rounded-2xl bg-[#FFFFFF] border border-[#2D0059]/10 py-8 px-6 flex items-center justify-center transition-transform duration-[600ms] hover:scale-[1.01]">
                <img
                  src="/assets/aistudio/2_8b3d465a.png"
                  alt="Logotipo Cristina Sandoval Coaching"
                  className="w-52 sm:w-60 h-auto object-contain"
                />
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-[#FF0097]/20 space-y-3 text-sm text-[#2D0059]/80">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-medium text-[#2D0059]">Modalidad</span>
                  <span>Presencial y online</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-medium text-[#2D0059]">Alcance</span>
                  <span>Ejecutivo, equipos y personal</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-medium text-[#2D0059]">Principio</span>
                  <span>Confidencialidad absoluta</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200} className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold tracking-wide text-[#FF0097]">
              Conoce más
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.5vw,3.1rem)] leading-[1.08] font-semibold tracking-tight text-[#2D0059] [text-wrap:balance]">
              Cristina Sandoval, tu coach ejecutiva y personal
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-[#2D0059]">
              Soy Cristina Sandoval. Acompaño a personas y equipos a definir sus metas, superar bloqueos y avanzar en etapas de cambio.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#2D0059]/80">
              Trabajo desde una escucha cercana, estructurada y libre de juicios. Combinamos perspectiva estratégica con herramientas prácticas para que cada conversación se traduzca en decisiones claras, límites sanos y avances sostenibles.
            </p>

            <div className="mt-8 pt-6 border-t border-[#2D0059]/10 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <p className="font-semibold text-[#2D0059]">Enfoque de trabajo</p>
                <p className="mt-1 text-[#2D0059]/75">
                  Planes a medida para directivos, profesionales en transición y equipos.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#2D0059]">Acreditación profesional</p>
                <p className="mt-1 text-[#2D0059]/75">
                  [ Marcador: añadir certificación ICF / EMCC y ciudad base ]
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 sm:mt-24 pt-16 border-t border-[#2D0059]/10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-sm font-semibold tracking-wide text-[#FF0097]">
                  Servicios
                </p>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2D0059] [text-wrap:balance]">
                  Tres caminos para impulsar tu siguiente etapa
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#2D0059]/75 max-w-md">
                Elige el formato que mejor responde a tu momento actual o conversemos para diseñarlo juntos.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.name} delay={idx * 180} className="flex">
                <article className="group w-full bg-[#FFFFFF] border border-[#2D0059]/12 rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-[transform,border-color,box-shadow] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#FF0097] hover:shadow-[0_14px_30px_-18px_rgba(45,0,89,0.2)]">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-xs font-semibold tabular-nums text-[#FF0097]">
                        {service.index}
                      </span>
                      <span className="text-xs text-[#2D0059]/70">{service.tagline}</span>
                    </div>

                    <h4 className="mt-4 font-serif text-2xl font-semibold text-[#2D0059]">
                      {service.name}
                    </h4>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#2D0059]/80">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#2D0059]/10 flex flex-col gap-4">
                    <p className="text-xs text-[#2D0059]/70">{service.format}</p>
                    <button
                      type="button"
                      onClick={() => onSelectService(service.name)}
                      className="inline-flex items-center justify-between w-full text-sm font-semibold text-[#2D0059] hover:text-[#FF0097] transition-colors duration-[400ms] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF0097]"
                    >
                      <span>Consultar por {service.name.toLowerCase()}</span>
                      <ArrowRight
                        className="w-4 h-4 text-[#FF0097] shrink-0 transition-transform duration-[400ms] group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={360}>
            <div className="mt-12 flex justify-center">
              <button
                type="button"
                onClick={() => onSelectService('Sesión inicial')}
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm sm:text-base font-medium text-[#FFFFFF] bg-[#2D0059] border-2 border-[#2D0059] rounded-full hover:bg-[#3A0073] hover:border-[#FF0097] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-12px_rgba(45,0,89,0.45)] active:translate-y-0 active:scale-[0.98] transition-[transform,border-color,background-color,box-shadow] duration-[400ms] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0097]"
              >
                <span>Reserva tu sesión inicial</span>
                <ArrowRight
                  className="w-4 h-4 text-[#FF0097] transition-transform duration-[400ms] group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
