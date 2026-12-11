import { Reveal } from './Reveal';

const TESTIMONIALS = [
  {
    initials: 'MV',
    name: 'Mariana Valenzuela',
    role: 'Directora de Operaciones',
    organization: 'Grupo Albor',
    service: 'Coaching ejecutivo · 12 semanas',
    quote:
      'Llegué saturada tras asumir una nueva dirección regional y sin margen para pensar a largo plazo. Con Cristina ordené mis prioridades, delegué con mayor claridad y recuperé foco estratégico sin alargar mis jornadas.',
  },
  {
    initials: 'RE',
    name: 'Rodrigo Echeverría',
    role: 'Gerente de Producto',
    organization: 'Nexo Digital',
    service: 'Coaching de equipos · 4 meses',
    quote:
      'Nuestras áreas trabajaban desconectadas y las reuniones semanales no cerraban acuerdos. El acompañamiento grupal mejoró la escucha interna y nos permitió cumplir las metas del semestre con menor fricción.',
  },
  {
    initials: 'SC',
    name: 'Sofía Castellanos',
    role: 'Fundadora',
    organization: 'Estudio Castellanos',
    service: 'Mentorías · 6 meses',
    quote:
      'Necesitaba tomar una decisión clave sobre el rumbo de mi estudio. Tener un espacio estructurado cada quincena me dio perspectiva, serenidad y la seguridad necesaria para lanzar una nueva línea de servicios.',
  },
];

export function TestimonialsSection() {
  return (
    <section
      aria-label="Testimonios"
      className="bg-[#FFF0F8] py-20 sm:py-24 border-y border-[#FF0097]/15"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#FF0097]">
                Testimonios
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2D0059] [text-wrap:balance]">
                Historias de claridad y avance
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#2D0059]/75 max-w-md">
              [ Marcador de contenido ] Ejemplos de testimonios — sustituir nombres, empresas y citas por reseñas autorizadas de clientes.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.name} delay={idx * 180} className="flex">
              <blockquote className="w-full bg-[#FFFFFF] border border-[#2D0059]/10 rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-[transform,border-color,box-shadow] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#FF0097]/50 hover:shadow-[0_14px_30px_-18px_rgba(45,0,89,0.18)]">
                <div>
                  <p className="text-xs font-semibold text-[#FF0097]">
                    {item.service}
                  </p>
                  <p className="mt-4 font-serif text-lg sm:text-[1.22rem] leading-relaxed text-[#2D0059]">
                    “{item.quote}”
                  </p>
                </div>

                <footer className="mt-8 pt-5 border-t border-[#2D0059]/10 flex items-center gap-3.5">
                  <div
                    title="Marcador opcional para foto del cliente"
                    className="w-10 h-10 rounded-full bg-[#2D0059] text-[#FFFFFF] ring-2 ring-[#FF0097]/35 font-serif text-sm font-semibold flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <cite className="not-italic block text-sm font-semibold text-[#2D0059] truncate">
                      {item.name}
                    </cite>
                    <p className="text-xs text-[#2D0059]/70 truncate">
                      {item.role} · {item.organization}
                    </p>
                  </div>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
