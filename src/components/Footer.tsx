"use client";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faLinkedin, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { useState } from "react";
import Formulario from "@/components/Formulario";
import API_ENDPOINTS from "@/config/api";
import HoneypotField from "@/components/shared/HoneypotField";
import CookieSettingsLink from "@/components/cookies/CookieSettingsLink";

const Footer = () => {
	const [openModal, setOpenModal] = useState(false);
	const [newsletterEmail, setNewsletterEmail] = useState("");
	const [website, setWebsite] = useState("");
	const [isSubmittingNewsletter, setIsSubmittingNewsletter] = useState(false);
	const [newsletterMessage, setNewsletterMessage] = useState<string | null>(null);
	const [aceptaNewsletter, setAceptaNewsletter] = useState(false);

	const handleNewsletterSubmit = async () => {
		const email = newsletterEmail.trim();
		setNewsletterMessage(null);

		if (!email) {
			setNewsletterMessage("Introduce un email válido.");
			return;
		}

		if (!aceptaNewsletter) {
			setNewsletterMessage("Para suscribirte tienes que aceptar las comunicaciones comerciales y la política de privacidad.");
			return;
		}

		setIsSubmittingNewsletter(true);
		try {
			const origen_ruta = `${window.location.pathname}${window.location.search}`;
			const response = await fetch(API_ENDPOINTS.LEADS, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					email,
					acepta_marketing: aceptaNewsletter,
acepta_politica: aceptaNewsletter,
					website,
					origen_ruta,
				}),
			});

			if (!response.ok) {
				const errorBody = await response.json().catch(() => null);
				const apiMessage =
					typeof errorBody?.error === "string"
						? errorBody.error
						: "No se pudo completar la suscripción";
				throw new Error(apiMessage);
			}

			setNewsletterMessage("Suscripción realizada correctamente.");
			setNewsletterEmail("");
		} catch (error) {
			const message =
				error instanceof Error
					? error.message
					: "No se pudo completar la suscripción. Inténtalo más tarde.";
			setNewsletterMessage(message);
		} finally {
			setIsSubmittingNewsletter(false);
		}
	};

	return (
		<footer className="mt-20 font-[Mulish]">
			{/* Bloque azul */}
			<div className="bg-[#010D3D] text-white">
				<div className="max-w-7xl mx-auto px-6 py-8">
					{/* Newsletter + RRSS */}
					<div className="flex flex-col md:flex-row justify-between items-center border-b border-white/20 pb-8 gap-6">
						<div className="w-full md:w-2/3">
							<div className="flex flex-col md:flex-row">
								<label htmlFor="newsletter-email" className="text-base block mb-1 w-full md:w-[400px] justify-center item-center py-2">
									<span className="block font-bold">Mantente al día</span>
									<span className="block text-sm text-white/80">Recibe novedades normativas, recursos prácticos y noticias de NormaPro.</span>
								</label>
								<HoneypotField value={website} onChange={setWebsite} />
								<input
									id="newsletter-email"
									type="email"
									placeholder="Tu correo electrónico"
									value={newsletterEmail}
									onChange={(e) => setNewsletterEmail(e.target.value)}
									disabled={isSubmittingNewsletter}
									className="px-4 rounded-md md:rounded-l-md md:rounded-r-none w-full text-black placeholder:text-gray-500 text-[15px] bg-white h-[40px] mb-3 md:mb-0"
								/>
								<button
									type="button"
									onClick={handleNewsletterSubmit}
									disabled={isSubmittingNewsletter}
									className="bg-gradient-to-r from-[#00b2e3] to-[#cca1dd] px-4 py-2 rounded-md md:rounded-l-none md:rounded-r-md text-white text-15px font-extrabold h-[40px] w-full md:w-[600px] disabled:opacity-70"
								>
									{isSubmittingNewsletter ? "Enviando..." : "Suscribirme a la newsletter"}
								</button>
							</div>
							<label className="mt-3 flex gap-3 items-start text-sm text-white/90">
								<input
									type="checkbox"
									checked={aceptaNewsletter}
									onChange={(e) => setAceptaNewsletter(e.target.checked)}
									className="mt-1"
								/>
								<span>Acepto recibir comunicaciones comerciales de NormaPro y la <Link href="/politica-de-privacidad" className="underline">política de privacidad</Link>.</span>
							</label>
							{newsletterMessage && (
								<p role="status" className="mt-2 text-sm text-white/90">{newsletterMessage}</p>
							)}
						</div>
						<div className="flex items-center gap-8 text-base">
							<span>Síguenos en</span>
							<Link href="https://www.linkedin.com/showcase/normapro" target="_blank" aria-label="LinkedIn">
								<FontAwesomeIcon icon={faLinkedin} className="text-[30px]" />
							</Link>
							<Link href="https://www.youtube.com/@NormaProYoutube" target="_blank" aria-label="YouTube">
								<FontAwesomeIcon icon={faYoutube} className="text-[30px]" />
							</Link>
							<Link href="https://instagram.com/normapro.app" target="_blank" rel="noopener noreferrer" aria-label="Instagram de NormaPro">
								<FontAwesomeIcon icon={faInstagram} className="text-[30px]" />
							</Link>
						</div>
					</div>

					{/* Navegación y logos */}
					<div className="grid grid-cols-12 gap-6 py-10">
						{/* Logo Pingüino - oculto en móvil, visible en desktop */}
						<div className="hidden md:flex col-span-12 md:col-span-2 justify-start items-end">
							<Link href="/">
								<Image
									src="/iconopinguino@2x.png"
									alt="NormaPro, ir a la portada"
									width={80}
									height={80}
									className="rounded-xl"
								/>
							</Link>
						</div>

						{/* Menú navegación */}
						<div className="col-span-12 md:col-span-6 flex flex-col md:grid md:grid-cols-2 md:gap-50 gap-5 text-base font-extrabold text-center md:text-left order-2 md:order-none">
							<div className="space-y-5">
								<Link href="/soluciones" className="block">Soluciones</Link>
								<Link href="/formacion" className="block">Academia NormaPro</Link>
								<Link href="/historias" className="block">Historias de clientes</Link>
								<Link href="/actualidad" className="block">Actualidad</Link>
								<Link href="/informes" className="block">Informes y guías</Link>
							</div>
							<div className="space-y-5">
								<Link href="/nosotros" className="block">Quiénes somos</Link>
								<Link href="/partners" className="block">Programa de partners</Link>
								<Link href="/trabaja" className="block">Trabaja en NormaPro</Link>
								<Link href="/politicas" className="block">Políticas corporativas</Link>
								<button type="button" onClick={() => setOpenModal(true)} className="block w-full text-center md:text-left cursor-pointer">
									Contacto
								</button>
								<button type="button" onClick={() => setOpenModal(true)} className="block w-full text-center md:text-left cursor-pointer text-[#00b2e3] underline underline-offset-4 whitespace-nowrap">
									Solicitar asesoramiento →
								</button>
							</div>
						</div>

						{/* Fila inferior móvil: pingüino + logo Instituto en la misma línea */}
						<div className="col-span-12 md:col-span-4 flex justify-between md:justify-end items-end order-3 md:order-none">
							<Link href="/" className="md:hidden">
								<Image
									src="/iconopinguino@2x.png"
									alt="NormaPro, ir a la portada"
									width={64}
									height={64}
									className="rounded-xl"
								/>
							</Link>
							<div className="flex flex-col items-end gap-2 max-w-[220px] text-right">
								<Image
									src="/footer/iconoInstituto.svg"
									alt="Instituto de Innovación Ciencia y Empresa"
									width={160}
									height={80}
								/>
								<p className="text-xs text-white/80">NormaPro es la plataforma tecnológica desarrollada por el Instituto de Innovación, Ciencia y Empresa (INICIE).</p>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Bloque blanco */}
			<div className="bg-white text-[#171717] text-sm">
				<div className="max-w-7xl mx-auto px-6 py-8">
					{/* Certificaciones + miembros */}
					<div className="flex flex-wrap justify-between items-center gap-6 md:mx-17">
						{/* Certificaciones */}
						<div className="flex flex-col items-center">
						<span className="font-extralight text-[11px] text-gray-600 mb-2">Sistemas de gestión certificados</span>
						<div className="place-items-center gap-6 flex md:flex-wrap md:items-center md:gap-15">
							{[
								{ img: "Grupo 4494@2x.png", alt: "AENOR Gestión de la calidad ISO 9001" },
								{ img: "Grupo 4502@2x.png", alt: "AENOR Seguridad de la información ISO/IEC 27001" },
								{ img: "Grupo 4506@2x.png", alt: "AENOR Seguridad y salud en el trabajo ISO 45001" },
								{ img: "Grupo 4498@2x.png", alt: "IQNet Certified Management System" }
							].map((sello) => (
								<Image
									key={sello.img}
									src={`/footer/${sello.img}`}
									alt={sello.alt}
									width={104}
									height={87}
									className="w-16 h-auto md:w-[104px]"
								/>
							))}
						</div>
						</div>

						{/* Separador vertical */}
						<div className="hidden md:block w-[2px] h-[95px] bg-gray-300" />

						{/* Miembros de */}
						<div className="flex flex-col items-center">
							<span className="font-extralight text-[11px] text-gray-600">Somos miembros de</span>
							<div className="flex items-center gap-10 mt-2">
								<Image
									src="/footer/Grupo 4492@2x.png"
									alt="ASCOM"
									width={128}
									height={47}
									className="w-20 h-auto md:w-[128px]"
								/>
								<Image
									src="/footer/Grupo 4490@2x.png"
									alt="AEC"
									width={128}
									height={47}
									className="w-20 h-auto md:w-[128px]"
								/>
							</div>
						</div>
					</div>

					{/* Texto legal */}
					<div className="mt-6 pt-6 md:pt-0 flex flex-col md:flex-row text-center md:text-left justify-between items-center md:items-start gap-4 text-xs text-gray-500">
						<p className="flex flex-row flex-wrap justify-center gap-x-6 gap-y-2 md:gap-10 order-1">
							<Link href="/aviso-legal" className="underline whitespace-nowrap">Aviso legal</Link>
							<Link href="/politica-de-privacidad" className="underline whitespace-nowrap">Política de privacidad</Link>
							<Link href="/politica-de-cookies-ue" className="underline whitespace-nowrap">Política de cookies</Link>
							<CookieSettingsLink className="underline whitespace-nowrap" />
						</p>
						<p className="order-2 md:order-none">
							NormaPro® es una marca registrada del Instituto de Innovación, Ciencia y Empresa.
						</p>
					</div>
				</div>
			</div>

			{/* Formulario de contacto */}
			{openModal && (
				<Formulario onClose={() => setOpenModal(false)} />
			)}
		</footer>
	);
};

export default Footer;
