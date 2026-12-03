'use client';

import { FormEvent, useState } from 'react';
import API_ENDPOINTS from '@/config/api';
import HoneypotField from '@/components/shared/HoneypotField';

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialFormData: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

type Props = {
  variant?: 'default' | 'instituto';
}

// La API guarda la consulta en un campo de 500 caracteres: asunto y mensaje juntos caben en él
const MAX_ASUNTO = 120;
const MAX_MENSAJE = 360;
const ERROR_ENVIO = 'No hemos podido enviar tu mensaje. Por favor, inténtalo de nuevo.';

const ContactoFormSection = ({ variant = 'default' }: Props) => {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [isSent, setIsSent] = useState(false);
  const [aceptaPolitica, setAceptaPolitica] = useState(false);
  const [website, setWebsite] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const isInstituto = variant === 'instituto';
  const politicaHref = isInstituto ? 'https://www.normapro.es/politica-de-privacidad?ref=instituto' : '/politica-de-privacidad';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { name, email, subject, message } = formData;
    const isValid =
      name.trim().length > 0 &&
      email.trim().length > 0 &&
      subject.trim().length > 0 &&
      message.trim().length > 0 &&
      aceptaPolitica;
    if (!isValid || isSubmitting) return;

    setErrorMessage(null);
    setIsSent(false);
    setIsSubmitting(true);
    try {
      // Misma ruta que los demás formularios, con «#contacto» para distinguirlo del de sesión estratégica
      const origen_ruta = `${window.location.pathname}${window.location.search}#contacto`;
      const response = await fetch(API_ENDPOINTS.LEADS, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: name.trim(),
          apellidos: '',
          email: email.trim(),
          consulta: `Asunto: ${subject.trim()}\n\n${message.trim()}`,
          acepta_politica: aceptaPolitica,
          origen_ruta,
          website,
          interes_tipo: 'general',
        }),
      });

      if (!response.ok) {
        throw new Error(`La API respondió ${response.status}`);
      }

      setFormData(initialFormData);
      setAceptaPolitica(false);
      setIsSent(true);
    } catch {
      // Sin conexión o la API rechaza el envío: el visitante conserva lo escrito y puede reintentar
      setErrorMessage(ERROR_ENVIO);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = isInstituto
    ? "w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm text-[#010D3D] outline-none placeholder:text-gray-400 focus:ring-1 focus:ring-[#010D3D]"
    : "w-full rounded-xl border border-[#C5CBD8] bg-white px-4 py-4 text-[15px] text-[#001B5D] outline-none placeholder:text-[#8A93AA] focus:ring-2 focus:ring-[#00B2E3]";

  const labelClass = isInstituto
    ? "mb-1 block text-sm text-[#010D3D]"
    : "mb-2 block text-[15px] font-medium text-[#001B5D]";

  if (isInstituto) {
    return (
      <div className="bg-gray-100 rounded-2xl p-8 w-full flex flex-col gap-4">
        <form onSubmit={handleSubmit} className="relative flex flex-col gap-4">
          <HoneypotField value={website} onChange={setWebsite} />
          <div className="flex flex-col gap-1">
            <label htmlFor="instituto-name" className={labelClass}>Nombre</label>
            <input id="instituto-name" name="name" type="text" required placeholder="Nombre" value={formData.name}
              onChange={(e) => { setFormData(p => ({ ...p, name: e.target.value })); setIsSent(false); setErrorMessage(null); }}
              className={inputClass} />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="instituto-email" className={labelClass}>Email</label>
            <input id="instituto-email" name="email" type="email" required placeholder="Email" value={formData.email}
              onChange={(e) => { setFormData(p => ({ ...p, email: e.target.value })); setIsSent(false); setErrorMessage(null); }}
              className={inputClass} />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="instituto-subject" className={labelClass}>Asunto</label>
            <input id="instituto-subject" name="subject" type="text" required maxLength={MAX_ASUNTO} placeholder="Escribe el asunto de tu mensaje" value={formData.subject}
              onChange={(e) => { setFormData(p => ({ ...p, subject: e.target.value })); setIsSent(false); setErrorMessage(null); }}
              className={inputClass} />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="instituto-message" className={labelClass}>Mensaje</label>
            <textarea id="instituto-message" name="message" required rows={5} maxLength={MAX_MENSAJE} value={formData.message}
              onChange={(e) => { setFormData(p => ({ ...p, message: e.target.value })); setIsSent(false); setErrorMessage(null); }}
              className={`${inputClass} resize-none`} />
          </div>
          <label className="flex items-start gap-2 text-sm text-[#010D3D]">
            <input type="checkbox" required checked={aceptaPolitica}
              onChange={(e) => { setAceptaPolitica(e.target.checked); setIsSent(false); setErrorMessage(null); }}
              className="mt-1" />
            <span>He leído y acepto la <a href={politicaHref} target="_blank" rel="noopener noreferrer" className="underline">política de privacidad</a>.</span>
          </label>
          <div className="flex flex-col gap-2">
            <button type="submit" disabled={isSubmitting}
              className="bg-[#010D3D] text-white font-bold px-6 py-2 rounded-lg w-fit hover:bg-[#04176f] transition text-sm disabled:cursor-not-allowed disabled:opacity-60">
              {isSubmitting ? 'Enviando...' : 'Enviar'}
            </button>
            {isSent && <p role="status" className="text-sm text-green-600"><span className="mr-1">✓</span>Envío realizado correctamente.</p>}
            {errorMessage && <p role="alert" className="text-sm text-red-600">{errorMessage}</p>}
          </div>
        </form>
      </div>
    );
  }

  return (
    <section className="w-full px-6 py-14 md:px-10">
      <div className="mx-auto max-w-7xl rounded-[24px] bg-[#E7E7F0] px-6 py-10 md:px-14 md:py-16">
        <h2 className="text-center text-2xl font-black text-[#010d3d] md:text-4xl">Contáctanos</h2>
        <p className="mx-auto mt-6 max-w-4xl text-center text-[16px] text-[#010d3d]">
          Estamos aquí para ayudarte. Si tienes alguna pregunta o necesitas más información, no dudes en contactarnos.
        </p>
        {/* Campos uno debajo de otro y el mensaje abajo, con el formulario centrado (no a todo el ancho) */}
        <form onSubmit={handleSubmit} className="relative mx-auto mt-12 max-w-2xl">
          <HoneypotField value={website} onChange={setWebsite} />
          <div className="space-y-5">
            <div className="space-y-5">
              <div>
                <label htmlFor="contact-name" className={labelClass}>Nombre</label>
                <input id="contact-name" name="name" type="text" required placeholder="Nombre" value={formData.name}
                  onChange={(e) => { setFormData(p => ({ ...p, name: e.target.value })); setIsSent(false); setErrorMessage(null); }}
                  className={inputClass} />
              </div>
              <div>
                <label htmlFor="contact-email" className={labelClass}>Email</label>
                <input id="contact-email" name="email" type="email" required placeholder="Email" value={formData.email}
                  onChange={(e) => { setFormData(p => ({ ...p, email: e.target.value })); setIsSent(false); setErrorMessage(null); }}
                  className={inputClass} />
              </div>
              <div>
                <label htmlFor="contact-subject" className={labelClass}>Asunto</label>
                <input id="contact-subject" name="subject" type="text" required maxLength={MAX_ASUNTO} placeholder="Escribe el asunto de tu mensaje" value={formData.subject}
                  onChange={(e) => { setFormData(p => ({ ...p, subject: e.target.value })); setIsSent(false); setErrorMessage(null); }}
                  className={inputClass} />
              </div>
            </div>
            <div>
              <label htmlFor="contact-message" className={labelClass}>Mensaje</label>
              <textarea id="contact-message" name="message" required maxLength={MAX_MENSAJE} value={formData.message}
                onChange={(e) => { setFormData(p => ({ ...p, message: e.target.value })); setIsSent(false); setErrorMessage(null); }}
                className="h-[136px] w-full resize-none rounded-xl border border-[#C5CBD8] bg-white px-4 py-4 text-[15px] text-[#001B5D] outline-none focus:ring-2 focus:ring-[#00B2E3]" />
            </div>
          </div>
          <label className="mt-10 flex items-start justify-center gap-3 text-[15px] text-[#001B5D]">
            <input type="checkbox" required checked={aceptaPolitica}
              onChange={(e) => { setAceptaPolitica(e.target.checked); setIsSent(false); setErrorMessage(null); }}
              className="mt-1" />
            <span>He leído y acepto la <a href={politicaHref} target="_blank" rel="noopener noreferrer" className="underline">política de privacidad</a>.</span>
          </label>
          <div className="mt-10 flex flex-col items-center gap-4">
            <button type="submit" disabled={isSubmitting}
              className="rounded-2xl bg-[#001B5D] px-10 py-4 text-[15px] font-extrabold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
              {isSubmitting ? 'Enviando...' : 'Enviar'}
            </button>
            {errorMessage && <p role="alert" className="text-center text-[16px] font-semibold text-red-600">{errorMessage}</p>}
            {isSent && (
              <p role="status" className="text-[20px] text-[#001B5D]">
                <span className="mr-2 font-black text-[#119F3B]">✓</span>
                El envío se ha realizado correctamente.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactoFormSection;