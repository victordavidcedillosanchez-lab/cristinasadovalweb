import { Reveal } from './Reveal';

const METRICS = [
  {
    value: '+320',
    label: 'Líderes y profesionales acompañados',
    context: 'Procesos individuales realizados desde 2018',
  },
  {
    value: '1,400 h',
    label: 'Horas de coaching efectivo',
    context: 'Sesiones 1:1 ejecutivas y dinámicas con equipos',
  },
  {
    value: '94%',
    label: 'Cumplimiento de objetivos',
    context: 'Reportado al cierre de programas de 12 semanas',
  },
  {
    value: '4.9 / 5',
    label: 'Valoración del acompañamiento',
    context: 'Encuesta anónima de cierre de clientes (n = 185)',
  },
];

export function ImpactMetricsSection() {
  return (
    <section
      aria-label="Cifras de acompañamiento"
      className="bg-[#FFF0F8] text-[#2D0059] py-14 sm:py-16 border-y border-[#FF0097]/15"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {METRICS.map((metric, idx) => (
            <Reveal
              key={metric.label}
              delay={idx * 150}
              className="border-t border-[#FF0097]/30 pt-5"
            >
              <p className="font-serif text-3xl sm:text-4xl font-semibold tabular-nums text-[#FF0097]">
                {metric.value}
              </p>
              <p className="mt-2 text-sm sm:text-base font-semibold text-[#2D0059]">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#2D0059]/75">
                {metric.context}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={400}>
          <p className="mt-8 pt-5 border-t border-[#2D0059]/10 text-xs text-[#2D0059]/70">
            [ Marcador de datos ] Cifras de impacto referenciales — actualizar con los indicadores verificados de Cristina Sandoval.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
