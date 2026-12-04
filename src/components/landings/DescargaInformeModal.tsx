'use client'

import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import API_ENDPOINTS from '@/config/api';
import HoneypotField from '@/components/shared/HoneypotField';

type Props = {
    isOpen: boolean;
    onClose: () => void;
    initialEmail?: string;
    tituloInforme?: string;
    imagenInforme?: string | null;
    /**
     * La API manda el enlace al informe por correo: en la ficha del informe (`/informes/{slug}`) y en las
     * landings cuyo bloque «Descarga informe» tiene enlace. Sin esto, la ventana no promete el envío.
     */
    entregaPorCorreo?: boolean;
}

type FormValues = {
    nombre: string;
    apellidos: string;
    empresa: string;
    cargo: string;
    pais: string;
    empleados: string;
    telefono: string;
    email: string;
    politica: boolean;
    demo: boolean;
    marketing: boolean;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
    nombre: '',
    apellidos: '',
    empresa: '',
    cargo: '',
    pais: '',
    empleados: '',
    telefono: '',
    email: '',
    politica: false,
    demo: false,
    marketing: false,
};

const DescargaInformeModal = ({
    isOpen,
    onClose,
    initialEmail = '',
    tituloInforme,
    imagenInforme,
    entregaPorCorreo = false,
}: Props) => {
    const [values, setValues] = useState<FormValues>(initialValues);
    const [errors, setErrors] = useState<FormErrors>({});
    const [website, setWebsite] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState<string | null>(null);
    // Email al que se ha enviado la solicitud; mientras tenga valor, la ventana muestra la confirmación
    const [enviadoA, setEnviadoA] = useState<string | null>(null);

    useEffect(() => {
        if (!isOpen) return;

        setValues({
            ...initialValues,
            email: initialEmail.trim(),
        });
        setErrors({});
        setSubmitMessage(null);
        setEnviadoA(null);
    }, [isOpen, initialEmail]);

    // Al cerrar, el foco vuelve al botón que abrió la ventana
    useEffect(() => {
        if (!isOpen) return;
        const anterior = document.activeElement as HTMLElement | null;
        return () => anterior?.focus();
    }, [isOpen]);

    // La ventana se cierra con Escape
    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    const validate = (data: FormValues): FormErrors => {
        const nextErrors: FormErrors = {};

        if (!data.nombre.trim()) nextErrors.nombre = 'Introduce tu nombre.';
        if (!data.apellidos.trim()) nextErrors.apellidos = 'Este campo es obligatorio';
        if (!data.empresa.trim()) nextErrors.empresa = 'Este campo es obligatorio';
        if (!data.cargo.trim()) nextErrors.cargo = 'Este campo es obligatorio';
        if (!data.pais.trim()) nextErrors.pais = 'Este campo es obligatorio';
        if (!data.empleados.trim()) nextErrors.empleados = 'Este campo es obligatorio';
        if (!data.telefono.trim()) nextErrors.telefono = 'Este campo es obligatorio';
        if (!data.email.trim()) nextErrors.email = 'Este campo es obligatorio';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) nextErrors.email = 'Introduce una dirección de correo electrónico válida.';
        if (!data.politica) nextErrors.politica = 'Debes aceptar la política de privacidad';

        return nextErrors;
    };

    const handleFieldChange = (
        event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const target = event.target;
        const { name } = target;
        const value = target instanceof HTMLInputElement && target.type === 'checkbox'
            ? target.checked
            : target.value;

        setValues((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => {
            if (!prev[name as keyof FormErrors]) return prev;
            const next = { ...prev };
            delete next[name as keyof FormErrors];
            return next;
        });
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSubmitMessage(null);

        const nextErrors = validate(values);
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) return;

        setIsSubmitting(true);
        try {
            const origen_ruta = `${window.location.pathname}${window.location.search}`;
            const response = await fetch(API_ENDPOINTS.LEADS, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nombre: values.nombre,
                    apellidos: values.apellidos,
                    empresa: values.empresa,
                    cargo: values.cargo,
                    pais: values.pais,
                    n_empleados: values.empleados,
                    telefono: values.telefono,
                    email: values.email,
                    acepta_marketing: values.marketing,
                    acepta_contacto: values.demo,
                    acepta_politica: values.politica,
                    interes: tituloInforme,
                    interes_tipo: 'informe',
                    origen_ruta,
                    website,
                }),
            });

            if (!response.ok) {
                throw new Error('No hemos podido tramitar tu solicitud. Se ha producido un problema al procesar tu solicitud. Por favor, inténtalo de nuevo.');
            }

            setEnviadoA(values.email.trim());
            setValues(initialValues);
        } catch (error) {
            const message =
                error instanceof Error
                    ? error.message
                    : 'No hemos podido tramitar tu solicitud. Se ha producido un problema al procesar tu solicitud. Por favor, inténtalo de nuevo.';
            setSubmitMessage(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#010d3d]/45 px-4 py-6 sm:items-center"
            onClick={onClose}
        >
            <div
                className="relative my-auto w-full max-w-[980px] overflow-hidden rounded-2xl sm:rounded-[28px] bg-[#f3f3f7] shadow-2xl"
                role="dialog"
                aria-modal="true"
                aria-label="Descarga del informe"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    aria-label="Cerrar"
                    onClick={onClose}
                    className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#c8ccdb] bg-white text-base font-bold leading-none text-[#19264f] transition-colors hover:bg-[#e8eaf2]"
                >
                    ✕
                </button>

                <div className="flex min-h-0 md:min-h-[640px]">

                    <div className="hidden md:flex w-[280px] lg:w-[330px] shrink-0 items-center justify-center bg-[#dedfe5] p-8">
                        <div className="flex h-[420px] w-[240px] lg:w-[260px] flex-col justify-between rounded-sm bg-white p-6 shadow-[0_8px_30px_rgba(12,22,59,0.15)]">
                            <div>
                                {imagenInforme ? (
                                    <img
                                        src={imagenInforme}
                                        alt={tituloInforme || 'Informe'}
                                        className="mb-6 h-56 w-full rounded-[14px] bg-[#f3f3f7] object-contain"
                                    />
                                ) : (
                                    <div className="mb-6 h-24 w-full rounded-[24px] bg-gradient-to-r from-[#47d7c5] to-[#1f9ed8]" />
                                )}
                                <p className="mb-6 text-center text-base font-semibold text-[#141f49] line-clamp-4">
                                    {tituloInforme || 'Informe completo'}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 bg-white p-5 sm:p-6 md:p-8">
                        <div className="mb-5 h-16 w-full rounded-2xl bg-gradient-to-r from-[#47d7c5] to-[#1f9ed8] md:hidden" />
                        {enviadoA ? (
                        <div role="status" className="flex min-h-[320px] flex-col items-start justify-center gap-4 text-left">
                            <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight text-[#1a274e] pr-8">
                                {entregaPorCorreo ? 'Te lo hemos enviado a tu correo' : 'Hemos recibido tus datos'}
                            </h3>
                            {entregaPorCorreo ? (
                                <p className="text-base sm:text-lg text-[#5e6786]">
                                    Lo hemos enviado a <strong className="font-bold text-[#1a274e]">{enviadoA}</strong>. Si no lo ves en unos minutos, mira en la carpeta de spam.
                                </p>
                            ) : (
                                <p className="text-base sm:text-lg text-[#5e6786]">
                                    Gracias. Nuestro equipo revisará tu solicitud y se pondrá en contacto contigo en <strong className="font-bold text-[#1a274e]">{enviadoA}</strong>.
                                </p>
                            )}
                            <button
                                type="button"
                                onClick={onClose}
                                autoFocus
                                className="rounded-xl bg-[#010d3d] px-10 py-3 text-base sm:text-lg font-bold text-white transition-colors hover:bg-[#04176f]"
                            >
                                Cerrar
                            </button>
                        </div>
                        ) : (
                        <>
                        <h3 className="mb-2 text-2xl sm:text-3xl font-extrabold leading-tight text-[#1a274e] pr-8">
                            {entregaPorCorreo ? 'Recibe el informe gratuito' : 'Solicita el informe gratuito'}
                        </h3>
                        {tituloInforme && (
                            <p className="mb-2 text-sm font-bold uppercase text-[#1f2f67]">
                                Informe seleccionado: {tituloInforme}
                            </p>
                        )}
                        <p className="mb-5 sm:mb-6 text-base sm:text-lg text-[#5e6786]">
                            {entregaPorCorreo
                                ? 'Rellena este formulario y te lo enviamos a tu email de manera gratuita.'
                                : 'Déjanos tus datos y nuestro equipo se pondrá en contacto contigo.'}
                        </p>

                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <HoneypotField value={website} onChange={setWebsite} />
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
                                    Nombre
                                    <input
                                        name="nombre"
                                        aria-invalid={!!errors.nombre}
                                        value={values.nombre}
                                        onChange={handleFieldChange}
                                        className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                        placeholder="Introduce tu nombre"
                                    />
                                    {errors.nombre && <span className="mt-1 block text-sm text-[#b42318]">{errors.nombre}</span>}
                                </label>

                                <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
                                    Apellidos
                                    <input
                                        name="apellidos"
                                        aria-invalid={!!errors.apellidos}
                                        value={values.apellidos}
                                        onChange={handleFieldChange}
                                        className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                        placeholder="Introduce tus apellidos"
                                    />
                                    {errors.apellidos && <span className="mt-1 block text-sm text-[#b42318]">{errors.apellidos}</span>}
                                </label>

                                <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
                                    Empresa
                                    <input
                                        name="empresa"
                                        aria-invalid={!!errors.empresa}
                                        value={values.empresa}
                                        onChange={handleFieldChange}
                                        className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                        placeholder="Nombre de tu empresa"
                                    />
                                    {errors.empresa && <span className="mt-1 block text-sm text-[#b42318]">{errors.empresa}</span>}
                                </label>

                                <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
                                    Cargo en la empresa
                                    <input
                                        name="cargo"
                                        aria-invalid={!!errors.cargo}
                                        value={values.cargo}
                                        onChange={handleFieldChange}
                                        className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                        placeholder="Introduce tu cargo"
                                    />
                                    {errors.cargo && <span className="mt-1 block text-sm text-[#b42318]">{errors.cargo}</span>}
                                </label>

                                <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
                                    País
                                    <input
                                        name="pais"
                                        aria-invalid={!!errors.pais}
                                        value={values.pais}
                                        onChange={handleFieldChange}
                                        className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                        placeholder="Introduce tu país"
                                    />
                                    {errors.pais && <span className="mt-1 block text-sm text-[#b42318]">{errors.pais}</span>}
                                </label>

                                <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
                                    Número de empleados
                                    <select
                                        name="empleados"
                                        value={values.empleados}
                                        onChange={handleFieldChange}
                                        className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base text-[#5e6786]"
                                    >
                                        <option value="">Selecciona un rango</option>
                                        <option value="1-10">1 - 10</option>
                                        <option value="11-50">11 - 50</option>
                                        <option value="51-200">51 - 200</option>
                                        <option value="200+">Más de 200</option>
                                    </select>
                                    {errors.empleados && <span className="mt-1 block text-sm text-[#b42318]">{errors.empleados}</span>}
                                </label>

                                <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
                                    Teléfono
                                    <input
                                        name="telefono"
                                        aria-invalid={!!errors.telefono}
                                        value={values.telefono}
                                        onChange={handleFieldChange}
                                        className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                        placeholder="Introduce tu teléfono"
                                    />
                                    {errors.telefono && <span className="mt-1 block text-sm text-[#b42318]">{errors.telefono}</span>}
                                </label>

                                <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
                                    Email
                                    <input
                                        name="email"
                                        aria-invalid={!!errors.email}
                                        type="email"
                                        value={values.email}
                                        onChange={handleFieldChange}
                                        className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                        placeholder="Introduce tu email"
                                    />
                                    {errors.email && <span className="mt-1 block text-sm text-[#b42318]">{errors.email}</span>}
                                </label>
                            </div>

                            {submitMessage && (
                                <p role="alert" className="text-left text-sm text-[#b42318]">{submitMessage}</p>
                            )}

                            <label className="flex items-start gap-2 text-left text-sm sm:text-base text-[#1b2a53]">
                                <input
                                    type="checkbox"
                                    name="politica"
                                    checked={values.politica}
                                    onChange={handleFieldChange}
                                    className="mt-1 h-4 w-4 shrink-0 rounded border-[#ccd1df]"
                                />
                                <span>Acepto la <a href="/politica-de-privacidad" target="_blank" rel="noopener noreferrer" className="underline">política de privacidad</a>, términos y condiciones, y el tratamiento de mis datos personales.</span>
                            </label>
                            {errors.politica && <p className="text-left text-sm text-[#b42318]">{errors.politica}</p>}

                            <label className="flex items-start gap-2 text-left text-sm sm:text-base text-[#1b2a53]">
                                <input
                                    type="checkbox"
                                    name="demo"
                                    checked={values.demo}
                                    onChange={handleFieldChange}
                                    className="mt-1 h-4 w-4 shrink-0 rounded border-[#ccd1df]"
                                />
                                Me gustaría que un consultor se pusiera en contacto conmigo para acordar una reunión demostrativa.
                            </label>

                            <label className="flex items-start gap-2 text-left text-sm sm:text-base text-[#1b2a53]">
                                <input
                                    type="checkbox"
                                    name="marketing"
                                    checked={values.marketing}
                                    onChange={handleFieldChange}
                                    className="mt-1 h-4 w-4 shrink-0 rounded border-[#ccd1df]"
                                />
                                Quiero recibir comunicaciones comerciales de NormaPro.
                            </label>

                            <div className="pt-2 text-center">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full sm:w-auto rounded-xl bg-[#010d3d] px-10 py-3 text-base sm:text-lg font-bold text-white transition-colors hover:bg-[#04176f]"
                                >
                                    {isSubmitting ? 'Enviando...' : 'Recibir el informe'}
                                </button>
                            </div>
                        </form>
                        </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DescargaInformeModal;