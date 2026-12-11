import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Linkedin,
  Mail,
} from 'lucide-react';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  selectedTopic: string;
  onTopicChange: (topic: string) => void;
}

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const TOPICS = [
  'Sesión inicial',
  'Asesoramiento',
  'Coaching de equipos',
  'Mentorías',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({
  selectedTopic,
  onTopicChange,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof FormValues, boolean>>({
    name: false,
    email: false,
    message: false,
  });
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    topic: string;
    message: string;
  } | null>(null);
  const [linkNotice, setLinkNotice] = useState<string | null>(null);

  const validateField = (field: keyof FormValues, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === 'name') {
      if (!trimmed) return 'Por favor, ingresa tu nombre.';
      if (trimmed.length < 2) return 'El nombre debe tener al menos 2 caracteres.';
    }
    if (field === 'email') {
      if (!trimmed) return 'Por favor, ingresa tu correo electrónico.';
      if (!EMAIL_REGEX.test(trimmed)) {
        return 'Ingresa un correo electrónico válido (ejemplo: nombre@empresa.com).';
      }
    }
    if (field === 'message') {
      if (!trimmed) return 'Cuéntame brevemente en qué te gustaría trabajar.';
      if (trimmed.length < 10) {
        return 'El mensaje debe contener al menos 10 caracteres.';
      }
    }
    return undefined;
  };

  const validateAll = (currentValues: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const nameErr = validateField('name', currentValues.name);
    const emailErr = validateField('email', currentValues.email);
    const messageErr = validateField('message', currentValues.message);
    if (nameErr) nextErrors.name = nameErr;
    if (emailErr) nextErrors.email = emailErr;
    if (messageErr) nextErrors.message = messageErr;
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, nextValue: string) => {
    const nextValues = { ...values, [field]: nextValue };
    setValues(nextValues);
    if (touched[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateField(field, nextValue),
      }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, values[field]),
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    const validationErrors = validateAll(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedData({
      name: values.name.trim(),
      email: values.email.trim(),
      topic: selectedTopic,
      message: values.message.trim(),
    });
    setValues({ name: '', email: '', message: '' });
    setTouched({ name: false, email: false, message: false });
    setErrors({});
  };

  const handlePlaceholderLinkClick = (label: string, markerUrl: string) => {
    setLinkNotice(
      `Marcador identificado (${label}): reemplaza "${markerUrl}" por el enlace real antes de publicar.`
    );
  };

  return (
    <section id="contacto" className="bg-[#FFFFFF] py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-[#FF0097]">
              Contacto
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] font-semibold tracking-tight text-[#2D0059] [text-wrap:balance]">
              Conversemos sobre tu próximo paso
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#2D0059]/80">
              Agenda una primera sesión de diagnóstico para explorar tus metas, resolver dudas sobre la metodología y definir el formato adecuado para ti o tu equipo.
            </p>

            <div className="mt-10 pt-8 border-t border-[#2D0059]/10 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#FF0097] mb-3">
                  Red profesional y canales directos
                </p>

                <div className="space-y-3">
                  <a
                    href="#linkedin-cristina-sandoval-pendiente"
                    onClick={(e) => {
                      e.preventDefault();
                      handlePlaceholderLinkClick(
                        'LinkedIn',
                        'https://www.linkedin.com/in/cristina-sandoval-pendiente'
                      );
                    }}
                    className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#FFF0F8] border border-[#FF0097]/20 hover:border-[#FF0097] hover:-translate-y-0.5 transition-[transform,border-color] duration-[300ms]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-10 h-10 rounded-full bg-[#2D0059] text-[#FFFFFF] flex items-center justify-center shrink-0">
                        <Linkedin className="w-4 h-4 text-[#FF0097]" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#2D0059]">
                          LinkedIn de Cristina Sandoval
                        </p>
                        <p className="text-xs text-[#2D0059]/70 truncate">
                          [ Marcador de enlace: URL de LinkedIn pendiente ]
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="w-4 h-4 text-[#FF0097] shrink-0 transition-transform duration-[300ms] group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      handlePlaceholderLinkClick(
                        'Correo directo',
                        'mailto:contacto@cristinasandoval.com'
                      )
                    }
                    className="w-full text-left group flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#FFFFFF] border border-[#2D0059]/12 hover:border-[#FF0097] hover:-translate-y-0.5 transition-[transform,border-color] duration-[300ms] cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-10 h-10 rounded-full bg-[#FFF0F8] text-[#FF0097] flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#2D0059]">
                          Correo electrónico
                        </p>
                        <p className="text-xs text-[#2D0059]/70 truncate">
                          [ Marcador: contacto@cristinasandoval.com ]
                        </p>
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handlePlaceholderLinkClick(
                        'WhatsApp',
                        'https://wa.me/520000000000'
                      )
                    }
                    className="w-full text-left group flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#FFFFFF] border border-[#2D0059]/12 hover:border-[#FF0097] hover:-translate-y-0.5 transition-[transform,border-color] duration-[300ms] cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-10 h-10 rounded-full bg-[#FFF0F8] text-[#FF0097] flex items-center justify-center shrink-0">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-4 h-4"
                          aria-hidden="true"
                        >
                          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                        </svg>
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#2D0059]">
                          Contacto por WhatsApp
                        </p>
                        <p className="text-xs text-[#2D0059]/70 truncate">
                          [ Marcador de enlace: número de WhatsApp pendiente ]
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="w-4 h-4 text-[#FF0097] shrink-0 transition-transform duration-[300ms] group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {linkNotice && (
                  <div
                    role="status"
                    className="animate-panel-in mt-4 p-3.5 rounded-2xl bg-[#FFF0F8] border border-[#FF0097]/40 text-xs text-[#2D0059] leading-relaxed"
                  >
                    {linkNotice}
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={240} className="lg:col-span-7">
            <div className="bg-[#FFFFFF] border border-[#2D0059]/12 rounded-3xl p-6 sm:p-8 lg:p-10">
              {submittedData ? (
                <div className="animate-panel-in py-6" role="status" aria-live="polite">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#2D0059] text-[#FF0097]">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-serif text-2xl sm:text-3xl font-semibold text-[#2D0059]">
                    Mensaje enviado con éxito
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#2D0059]/80 leading-relaxed">
                    Gracias, <span className="font-semibold text-[#2D0059]">{submittedData.name}</span>. Hemos registrado tu consulta sobre <span className="font-semibold text-[#2D0059]">{submittedData.topic}</span> y responderemos a <span className="font-semibold text-[#2D0059]">{submittedData.email}</span> en menos de 24 horas hábiles.
                  </p>

                  <div className="mt-6 p-4 rounded-2xl bg-[#FFF0F8] border border-[#FF0097]/20 text-xs sm:text-sm text-[#2D0059]/85">
                    <p className="font-semibold text-[#2D0059]">Resumen de tu mensaje:</p>
                    <p className="mt-1.5 leading-relaxed">{submittedData.message}</p>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="px-7 py-3 text-sm font-medium text-[#FFFFFF] bg-[#2D0059] border-2 border-[#2D0059] rounded-full hover:border-[#FF0097] active:scale-[0.98] transition-[transform,border-color] cursor-pointer"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <p className="text-sm font-semibold text-[#2D0059] mb-2.5">
                      Motivo de consulta
                    </p>
                    <div
                      className="flex flex-wrap gap-2"
                      role="group"
                      aria-label="Seleccionar motivo de consulta"
                    >
                      {TOPICS.map((topic) => {
                        const isActive = selectedTopic === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => onTopicChange(topic)}
                            aria-pressed={isActive}
                            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full border-2 active:scale-[0.97] transition-[transform,border-color,background-color,color] duration-[300ms] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0097] ${
                              isActive
                                ? 'bg-[#2D0059] text-[#FFFFFF] border-[#2D0059] hover:border-[#FF0097]'
                                : 'bg-[#FFF0F8] text-[#2D0059] border-transparent hover:border-[#FF0097]'
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#2D0059] mb-2"
                    >
                      Nombre
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      onBlur={() => handleBlur('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Tu nombre completo"
                      className={`w-full px-4 py-3 text-sm sm:text-base rounded-2xl bg-[#FFF0F8]/60 text-[#2D0059] placeholder:text-[#2D0059]/45 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF0097]/30 ${
                        errors.name
                          ? 'border-[#C81E4B] focus:border-[#C81E4B]'
                          : 'border-[#2D0059]/15 focus:border-[#FF0097]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="animate-panel-in mt-2 flex items-center gap-1.5 text-xs font-medium text-[#C81E4B]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#2D0059] mb-2"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="tu@correo.com"
                      className={`w-full px-4 py-3 text-sm sm:text-base rounded-2xl bg-[#FFF0F8]/60 text-[#2D0059] placeholder:text-[#2D0059]/45 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF0097]/30 ${
                        errors.email
                          ? 'border-[#C81E4B] focus:border-[#C81E4B]'
                          : 'border-[#2D0059]/15 focus:border-[#FF0097]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="animate-panel-in mt-2 flex items-center gap-1.5 text-xs font-medium text-[#C81E4B]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-[#2D0059]"
                      >
                        Mensaje
                      </label>
                      <span className="text-xs tabular-nums text-[#2D0059]/65">
                        {values.message.trim().length} caracteres
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Cuéntame brevemente qué objetivo buscas alcanzar o en qué etapa te encuentras..."
                      className={`w-full px-4 py-3 text-sm sm:text-base rounded-2xl bg-[#FFF0F8]/60 text-[#2D0059] placeholder:text-[#2D0059]/45 border transition-colors resize-y focus:outline-none focus:ring-2 focus:ring-[#FF0097]/30 ${
                        errors.message
                          ? 'border-[#C81E4B] focus:border-[#C81E4B]'
                          : 'border-[#2D0059]/15 focus:border-[#FF0097]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="animate-panel-in mt-2 flex items-center gap-1.5 text-xs font-medium text-[#C81E4B]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#2D0059]/70">
                      Respuesta confidencial en un máximo de 24 h hábiles.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-8 py-3.5 text-sm sm:text-base font-medium text-[#FFFFFF] bg-[#2D0059] border-2 border-[#2D0059] rounded-full hover:bg-[#3A0073] hover:border-[#FF0097] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-12px_rgba(45,0,89,0.45)] active:translate-y-0 active:scale-[0.98] transition-[transform,border-color,background-color,box-shadow] duration-[400ms] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF0097]"
                    >
                      Enviar mensaje
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
