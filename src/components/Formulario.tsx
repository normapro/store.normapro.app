'use client';
import React from "react";
import API_ENDPOINTS from "@/config/api";
import HoneypotField from "@/components/shared/HoneypotField";
import { EMPRESA } from "@/libs/empresa";

type FormularioProps = {
  onClose: () => void;
  zIndexClass?: string;
  interes?: { tipo: string; texto: string; sector?: string }; // Producto o sector desde el que se abre
};

type FormState = {
  nombre: string;
  empresa: string;
  telefono: string;
  email: string;
  cargo: string;
  n_empleados: string;
  consulta: string;
  acepta_marketing: boolean;
  acepta_contacto: boolean;
  acepta_politica: boolean;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  nombre: "",
  empresa: "",
  telefono: "",
  email: "",
  cargo: "",
  n_empleados: "",
  consulta: "",
  acepta_marketing: false,
  acepta_contacto: false,
  acepta_politica: false,
};

const Formulario: React.FC<FormularioProps> = ({ onClose, zIndexClass, interes }) => {
  const [form, setForm] = React.useState<FormState>(initialForm);
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [website, setWebsite] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitMessage, setSubmitMessage] = React.useState<string | null>(null);
  const [isSent, setIsSent] = React.useState(false);

  // Escape cierra la ventana
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  // Al cerrar, el foco vuelve al botón que abrió la ventana
  React.useEffect(() => {
    const anterior = document.activeElement as HTMLElement | null;
    return () => anterior?.focus();
  }, []);

  // Al corregir un campo se quita su aviso
  const limpiaError = (name: string) => {
    setErrors((prev) => {
      if (!prev[name as keyof FormErrors]) return prev;
      const next = { ...prev };
      delete next[name as keyof FormErrors];
      return next;
    });
  };

  const onTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    limpiaError(name);
  };

  const onCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: checked }));
    limpiaError(name);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitMessage(null);

    // Cada aviso sale junto a su campo y el foco va al primero que falla
    const nextErrors: FormErrors = {};
    if (!form.nombre.trim()) nextErrors.nombre = "Introduce tu nombre y apellidos.";
    if (!form.empresa.trim()) nextErrors.empresa = "Introduce el nombre de tu empresa.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = "Introduce una dirección de correo electrónico válida.";
    if (!form.acepta_politica) nextErrors.acepta_politica = "Debes aceptar la política de privacidad.";
    if (!form.acepta_contacto) nextErrors.acepta_contacto = "Necesitamos tu permiso para contactarte.";
    setErrors(nextErrors);

    const primero = Object.keys(nextErrors)[0];
    if (primero) {
      (e.currentTarget.elements.namedItem(primero) as HTMLElement | null)?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const origen_ruta = `${window.location.pathname}${window.location.search}`;
      const response = await fetch(API_ENDPOINTS.LEADS, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          origen_ruta,
          website,
          interes: interes?.texto,
          interes_tipo: interes?.tipo ?? "general",
          interes_sector: interes?.sector,
        }),
      });

      if (!response.ok) {
        throw new Error("No hemos podido enviar tu solicitud. Se ha producido un problema al enviar el formulario. Por favor, inténtalo de nuevo.");
      }

      setSubmitMessage("Gracias por contactar con NormaPro. Hemos recibido tu solicitud. Nuestro equipo se pondrá en contacto contigo para conocer tus necesidades y concertar una reunión personalizada.");
      setIsSent(true);
      setForm(initialForm);
    } catch {
      // Sin conexión el navegador da un error en inglés («Failed to fetch»): siempre el aviso en español
      setSubmitMessage("No hemos podido enviar tu solicitud. Se ha producido un problema al enviar el formulario. Por favor, inténtalo de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 ${zIndexClass || "z-[110]"} flex items-start justify-center overflow-y-auto bg-black/70 p-3 sm:items-center sm:p-4`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="formulario-titulo"
        className="my-2 flex w-full max-w-2xl max-h-[95vh] flex-col overflow-hidden rounded-3xl bg-[#f4f5f7] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Título */}
        <div className="flex shrink-0 items-start justify-between bg-[#f4f5f7] p-5 pb-3 sm:p-6 sm:pb-3">
          <div>
            <h2 id="formulario-titulo" className="mb-1 text-left text-xl font-extrabold text-gray-800 sm:text-2xl">
              Descubre cómo NormaPro puede ayudar a tu empresa
            </h2>
            <p className="mb-1 text-left text-sm font-bold text-gray-800">
              Llámanos ahora al{" "}
              <a href={EMPRESA.telefonoHref} className="underline">
                {EMPRESA.telefono}
              </a>
            </p>
            <p className="text-left text-sm text-gray-600">
              Cuéntanos cómo podemos ayudarte. Nuestro equipo contactará contigo para conocer tus necesidades y concertar una reunión personalizada, gratuita y sin compromiso.
            </p>
          </div>
          <button
            onClick={onClose}
            className="ml-3 rounded-full px-3 py-1 text-3xl leading-none text-black hover:bg-black/10"
            aria-label="Cerrar formulario"
          >
            ✕
          </button>
        </div>

        {/* Formulario */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="min-h-0 flex-1 overflow-y-auto rounded-b-3xl bg-[#e9eaee] p-5 text-left sm:p-6"
        >
          <HoneypotField value={website} onChange={setWebsite} />
          {interes && (
            <p className="mb-4 rounded-lg bg-white px-4 py-2 text-sm text-gray-700">
              Estás consultando por: <strong>{interes.texto}</strong>
              {interes.sector && <> · Sector: <strong>{interes.sector}</strong></>}
            </p>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="formulario-nombre" className="block text-sm font-semibold mb-1">
                Nombre y apellidos *
              </label>
              <input
                id="formulario-nombre"
                autoFocus
                name="nombre"
                type="text"
                maxLength={80}
                autoComplete="name"
                placeholder="Introduce tu nombre y apellidos"
                value={form.nombre}
                onChange={onTextChange}
                required
                aria-invalid={!!errors.nombre}
                aria-describedby={errors.nombre ? "formulario-nombre-error" : undefined}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 bg-white"
              />
              {errors.nombre && <p id="formulario-nombre-error" className="mt-1 text-sm text-red-500">{errors.nombre}</p>}
            </div>
            <div>
              <label htmlFor="formulario-empresa" className="block text-sm font-semibold mb-1">
                Empresa *
              </label>
              <input
                id="formulario-empresa"
                name="empresa"
                type="text"
                maxLength={150}
                autoComplete="organization"
                placeholder="Nombre de tu empresa"
                value={form.empresa}
                onChange={onTextChange}
                required
                aria-invalid={!!errors.empresa}
                aria-describedby={errors.empresa ? "formulario-empresa-error" : undefined}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 bg-white"
              />
              {errors.empresa && <p id="formulario-empresa-error" className="mt-1 text-sm text-red-500">{errors.empresa}</p>}
            </div>
            <div>
              <label htmlFor="formulario-email" className="block text-sm font-semibold mb-1">
                Tu mejor email *
              </label>
              <input
                id="formulario-email"
                name="email"
                type="email"
                maxLength={254}
                autoComplete="email"
                placeholder="nombre@tuempresa.com"
                value={form.email}
                onChange={onTextChange}
                required
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "formulario-email-error" : undefined}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 bg-white"
              />
              {errors.email && <p id="formulario-email-error" className="mt-1 text-sm text-red-500">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="formulario-telefono" className="block text-sm font-semibold mb-1">
                Teléfono
              </label>
              <input
                id="formulario-telefono"
                name="telefono"
                type="tel"
                maxLength={20}
                autoComplete="tel"
                placeholder="Introduce tu teléfono"
                value={form.telefono}
                onChange={onTextChange}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label htmlFor="formulario-cargo" className="block text-sm font-semibold mb-1">
                Cargo
              </label>
              <select
                id="formulario-cargo"
                name="cargo"
                autoComplete="organization-title"
                value={form.cargo}
                onChange={onTextChange}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 bg-white"
              >
                <option value="">Selecciona tu cargo</option>
                <option value="Dirección general / Gerencia / CEO">Dirección general / Gerencia / CEO</option>
                <option value="Dirección de área">Dirección de área (RR. HH., Operaciones, Finanzas, IT…)</option>
                <option value="Responsable de departamento">Responsable o jefe de departamento</option>
                <option value="Técnico / Especialista">Técnico / Especialista</option>
                <option value="Administración">Administración</option>
                <option value="Consultor externo">Consultor o asesor externo</option>
                <option value="Otro">Otro</option>
              </select>
            </div>
            <div>
              <label htmlFor="formulario-n_empleados" className="block text-sm font-semibold mb-1">
                Número de empleados
              </label>
              <select
                id="formulario-n_empleados"
                name="n_empleados"
                value={form.n_empleados}
                onChange={onTextChange}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 bg-white"
              >
                <option value="">Selecciona un rango</option>
                <option value="1-9">1-9 empleados</option>
                <option value="10-49">10-49 empleados</option>
                <option value="50-249">50-249 empleados</option>
                <option value="250-499">250-499 empleados</option>
                <option value="500-999">500-999 empleados</option>
                <option value="1000+">1.000 o más empleados</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="formulario-consulta" className="block text-sm font-semibold mb-1">
                ¿En qué podemos ayudarte?
              </label>
              <textarea
                id="formulario-consulta"
                name="consulta"
                rows={3}
                maxLength={500}
                placeholder="Cuéntanos tu consulta o lo que necesitas"
                value={form.consulta}
                onChange={onTextChange}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 bg-white resize-none"
              />
            </div>
          </div>

          <div className="mt-5 space-y-1 text-sm text-gray-700 font-semibold">
            <label className="flex gap-3 items-start">
              <input
                type="checkbox"
                name="acepta_politica"
                checked={form.acepta_politica}
                onChange={onCheckboxChange}
                aria-invalid={!!errors.acepta_politica}
                className="mt-1"
              />
              <span>He leído y acepto la <a className="text-blue-600" href="https://www.normapro.es/politica-de-privacidad" target="_blank" rel="noopener noreferrer">política de privacidad</a> de NormaPro. *</span>
            </label>
            {errors.acepta_politica && <p className="pl-6 text-sm text-red-500">{errors.acepta_politica}</p>}
            <label className="flex gap-3 items-start">
              <input
                type="checkbox"
                name="acepta_contacto"
                checked={form.acepta_contacto}
                onChange={onCheckboxChange}
                aria-invalid={!!errors.acepta_contacto}
                className="mt-1"
              />
              Acepto que algún miembro del equipo de NormaPro se ponga en contacto conmigo para acordar una reunión demostrativa. *
            </label>
            {errors.acepta_contacto && <p className="pl-6 text-sm text-red-500">{errors.acepta_contacto}</p>}
            <label className="flex gap-3 items-start">
              <input
                type="checkbox"
                name="acepta_marketing"
                checked={form.acepta_marketing}
                onChange={onCheckboxChange}
                className="mt-1"
              />
              Deseo recibir comunicaciones comerciales sobre las soluciones, servicios y novedades de NormaPro.
            </label>
          </div>

          {submitMessage && (
            <p role={isSent ? "status" : "alert"} className={`mt-4 text-center text-sm font-semibold ${isSent ? "text-[#119F3B]" : "text-red-500"}`}>{submitMessage}</p>
          )}

          <div className="flex justify-center mt-5">
            {isSent ? (
              <button
                type="button"
                onClick={onClose}
                className="bg-[#0b1b4d] text-white font-semibold px-10 py-3 rounded-xl hover:bg-[#132a6e] transition"
              >
                Cerrar
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#0b1b4d] text-white font-semibold px-10 py-3 rounded-xl hover:bg-[#132a6e] transition"
              >
                {isSubmitting ? "Enviando..." : "Solicitar asesoramiento"}
              </button>
            )}
          </div>

          <div className="mt-4 flex justify-center sm:hidden">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#0b1b4d] px-8 py-2 font-semibold text-[#0b1b4d]"
            >
              Cerrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Formulario;
