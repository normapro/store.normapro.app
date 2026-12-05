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
}

type FormValues = {
    nombre: string;
    email: string;
    empresa: string;
    politica: boolean;
    marketing: boolean;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
    nombre: '',
    email: '',
    empresa: '',
    politica: false,
    marketing: false,
};

const DescargaInformeModal = ({
    isOpen,
    onClose,
    initialEmail = '',
    tituloInforme,
    imagenInforme,
}: Props) => {
    const [values, setValues] = useState<FormValues>(initialValues);
    const [errors, setErrors] = useState<FormErrors>({});
    const [website, setWebsite] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState<string | null>(null);
    const [isSent, setIsSent] = useState(false);

    useEffect(() => {
        if (!isOpen) return;

        setValues({
            ...initialValues,
            email: initialEmail.trim(),
        });
        setErrors({});
        setSubmitMessage(null);
        setIsSent(false);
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
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) nextErrors.email = 'Introduce una dirección de correo electrónico válida.';
        if (!data.politica) nextErrors.politica = 'Debes aceptar la política de privacidad';

        return nextErrors;
    };

    const handleFieldChange = (
        event: ChangeEvent<HTMLInputElement>
    ) => {
        const target = event.target;
        const { name } = target;
        const value = target.type === 'checkbox' ? target.checked : target.value;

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
        if (isSubmitting) return;
        setSubmitMessage(null);

        const nextErrors = validate(values);
        setErrors(nextErrors);

        const primero = Object.keys(nextErrors)[0];
        if (primero) {
            (event.currentTarget.elements.namedItem(primero) as HTMLElement | null)?.focus();
            return;
        }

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
                    empresa: values.empresa,
                    email: values.email,
                    acepta_marketing: values.marketing,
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

            setSubmitMessage('Solicitud recibida. Hemos recibido tu solicitud.');
            setIsSent(true);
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
                className="relative my-auto flex w-full max-w-[860px] max-h-[calc(100vh-3rem)] overflow-hidden rounded-2xl sm:rounded-[28px] bg-[#f3f3f7] shadow-2xl"
                role="dialog"
                aria-modal="true"
                aria-labelledby="descarga-informe-titulo"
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

                <div className="flex min-h-0 w-full">

                    <div className="hidden md:flex w-[260px] lg:w-[300px] shrink-0 items-center justify-center bg-[#dedfe5] p-6">
                        <div className="flex w-[220px] lg:w-[240px] flex-col justify-between rounded-sm bg-white p-5 shadow-[0_8px_30px_rgba(12,22,59,0.15)]">
                            <div>
                                {imagenInforme ? (
                                    <img
                                        src={imagenInforme}
                                        alt={tituloInforme || 'Informe'}
                                        className="mb-4 h-48 w-full rounded-[14px] bg-[#f3f3f7] object-contain"
                                    />
                                ) : (
                                    <div className="mb-4 h-24 w-full rounded-[24px] bg-gradient-to-r from-[#47d7c5] to-[#1f9ed8]" />
                                )}
                                <p className="mb-4 text-center text-base font-semibold text-[#141f49] line-clamp-4">
                                    {tituloInforme || 'Informe completo'}
                                </p>
                            </div>
                            <div className="text-right text-xs font-bold text-[#1f2f67]">NormaPro</div>
                        </div>
                    </div>

                    <div className="min-h-0 flex-1 overflow-y-auto bg-white p-5 sm:p-6">
                        <div className="mb-5 h-16 w-full rounded-2xl bg-gradient-to-r from-[#47d7c5] to-[#1f9ed8] md:hidden" />
                        <h3 id="descarga-informe-titulo" className="mb-2 text-2xl sm:text-3xl font-extrabold leading-tight text-[#1a274e] pr-8">
                            Recibe el informe gratuito
                        </h3>
                        <p className="mb-4 text-base text-[#5e6786]">
                            Déjanos tus datos y te enviaremos el informe a tu correo electrónico.
                        </p>

                        {tituloInforme && (
                            <div className="mb-4 rounded-xl bg-[#f3f3f7] px-4 py-3 text-left">
                                <p className="text-sm font-semibold text-[#5e6786]">Informe seleccionado</p>
                                <p className="text-base font-bold text-[#1b2a53]">{tituloInforme}</p>
                            </div>
                        )}

                        <form className="space-y-3" onSubmit={handleSubmit} noValidate>
                            <HoneypotField value={website} onChange={setWebsite} />
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
                                    Nombre *
                                    <input
                                        name="nombre"
                                        aria-invalid={!!errors.nombre}
                                        required
                                        maxLength={80}
                                        autoComplete="given-name"
                                        value={values.nombre}
                                        onChange={handleFieldChange}
                                        className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                        placeholder="Tu nombre"
                                    />
                                    {errors.nombre && <span className="mt-1 block text-sm text-[#b42318]">{errors.nombre}</span>}
                                </label>

                                <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53]">
                                    Correo electrónico *
                                    <input
                                        name="email"
                                        aria-invalid={!!errors.email}
                                        required
                                        type="email"
                                        maxLength={254}
                                        autoComplete="email"
                                        value={values.email}
                                        onChange={handleFieldChange}
                                        className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                        placeholder="tu@empresa.com"
                                    />
                                    {errors.email && <span className="mt-1 block text-sm text-[#b42318]">{errors.email}</span>}
                                </label>

                                <label className="text-left text-sm sm:text-base font-semibold text-[#1b2a53] sm:col-span-2">
                                    Empresa (opcional)
                                    <input
                                        name="empresa"
                                        maxLength={150}
                                        autoComplete="organization"
                                        value={values.empresa}
                                        onChange={handleFieldChange}
                                        className="mt-1 h-11 w-full rounded-xl border border-[#ccd1df] bg-white px-3 text-sm sm:text-base"
                                        placeholder="Nombre de tu empresa"
                                    />
                                </label>
                            </div>

                            <label className="flex items-start gap-2 text-left text-sm sm:text-base text-[#1b2a53]">
                                <input
                                    type="checkbox"
                                    name="marketing"
                                    checked={values.marketing}
                                    onChange={handleFieldChange}
                                    className="mt-1 h-4 w-4 shrink-0 rounded border-[#ccd1df]"
                                />
                                Deseo recibir información comercial sobre las soluciones y servicios de NormaPro.
                            </label>

                            <label className="flex items-start gap-2 text-left text-sm sm:text-base text-[#1b2a53]">
                                <input
                                    type="checkbox"
                                    name="politica"
                                    aria-invalid={!!errors.politica}
                                    checked={values.politica}
                                    onChange={handleFieldChange}
                                    className="mt-1 h-4 w-4 shrink-0 rounded border-[#ccd1df]"
                                />
                                <span>Acepto la <a href="/politica-de-privacidad" target="_blank" rel="noopener noreferrer" className="underline">política de privacidad</a>, términos y condiciones, y el tratamiento de mis datos personales.</span>
                            </label>
                            {errors.politica && <p className="text-left text-sm text-[#b42318]">{errors.politica}</p>}

                            {submitMessage && (
                                <p role={isSent ? 'status' : 'alert'} className={`text-left text-sm font-semibold ${isSent ? 'text-[#119F3B]' : 'text-[#b42318]'}`}>{submitMessage}</p>
                            )}

                            <div className="pt-1 text-center">
                                {isSent ? (
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="w-full sm:w-auto rounded-xl bg-[#010d3d] px-10 py-3 text-base sm:text-lg font-bold text-white transition-colors hover:bg-[#04176f]"
                                    >
                                        Cerrar
                                    </button>
                                ) : (
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full sm:w-auto rounded-xl bg-[#010d3d] px-10 py-3 text-base sm:text-lg font-bold text-white transition-colors hover:bg-[#04176f]"
                                    >
                                        {isSubmitting ? 'Enviando...' : 'Recibir el informe'}
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DescargaInformeModal;
