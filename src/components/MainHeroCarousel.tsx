"use client";
import HeroUserCount from "./HeroUserCount";
import { useState } from "react";
import Image from "next/image";
import Formulario from "./Formulario";

const heroImages = [
	{ src: "head_img1@2x.png", w: 1274, h: 718, size: "w-[300px] md:w-[350px] lg:w-[500px] xl:w-[700px]", sizes: "(min-width: 1280px) 700px, (min-width: 1024px) 500px, (min-width: 768px) 350px, 300px", z: "z-[10]", offsetY: "translate-y-[20px]", fadeInOrder: 3 },
	{ src: "head_img2@2x.png", w: 1382, h: 826, size: "w-[400px] md:w-[450px] lg:w-[600px] xl:w-[720px]", sizes: "(min-width: 1280px) 720px, (min-width: 1024px) 600px, (min-width: 768px) 450px, 400px", z: "z-[20]", offsetY: "translate-y-[10px]", fadeInOrder: 2 },
	{ src: "head_img3@2x.png", w: 1382, h: 826, size: "w-[550px] md:w-[600px] lg:w-[650px] xl:w-[750px]", sizes: "(min-width: 1280px) 750px, (min-width: 1024px) 650px, (min-width: 768px) 600px, 550px", z: "z-[30]", offsetY: "translate-y-0", fadeInOrder: 1 },
	{ src: "head_img4@2x.png", w: 1274, h: 718, size: "w-[400px] md:w-[450px] lg:w-[600px] xl:w-[720px]", sizes: "(min-width: 1280px) 720px, (min-width: 1024px) 600px, (min-width: 768px) 450px, 400px", z: "z-[20]", offsetY: "translate-y-[10px]", fadeInOrder: 2 },
	{ src: "head_img5@2x.png", w: 1274, h: 718, size: "w-[300px] md:w-[350px] lg:w-[500px] xl:w-[700px]", sizes: "(min-width: 1280px) 700px, (min-width: 1024px) 500px, (min-width: 768px) 350px, 300px", z: "z-[10]", offsetY: "translate-y-[20px]", fadeInOrder: 3 },
];

const heroImagesMobile = [
	{ src: "head_mobile1@2x.png", w: 634, h: 358, fadeInOrder: 1 },
	{ src: "head_mobile2@2x.png", w: 634, h: 358, fadeInOrder: 2 },
	{ src: "head_mobile3@2x.png", w: 650, h: 366, fadeInOrder: 3 },
];

const MainHeroCarousel = () => {
	const [openModal, setOpenModal] = useState(false);

	return (
		<section className="relative w-full md:h-[800px] lg:h-[880px] flex flex-col items-center text-center text-[#010D3D] overflow-hidden bg-[#FFFFFF] pt-12 pb-8 md:pt-8 md:pb-0">

			{/* Fondo decorativo izquierdo — Desktop */}
			<div
				className="hidden md:block absolute inset-0 z-0 bg-no-repeat bg-left bg-[length:25%] top-[-200px]"
				style={{ backgroundImage: "url(/main/hielo1.png)" }}
			/>
			{/* Fondo decorativo derecho — Desktop */}
			<div
				className="hidden md:block absolute inset-0 z-0 bg-no-repeat bg-right bg-[length:25%] top-[200px]"
				style={{ backgroundImage: "url(/main/hielo1.png)" }}
			/>

			{/* Fondo decorativo izquierdo — Móvil */}
			<div
				className="block md:hidden absolute top-0 -left-20 w-full h-[200px] z-0 bg-no-repeat bg-left bg-[length:45%]"
				style={{ backgroundImage: "url(/main/hielo1.png)" }}
			/>
			{/* Fondo decorativo derecho — Móvil */}
			<div
				className="block md:hidden absolute top-[100px] left-20 w-full h-[200px] z-0 bg-no-repeat bg-right bg-[length:45%]"
				style={{ backgroundImage: "url(/main/hielo1.png)" }}
			/>

			{/* Texto y CTA */}
			<div className="relative z-30 px-4 max-w-6xl">
				<h1 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight">Controla el cumplimiento normativo. <br className="hidden md:inline" />Automatiza tus procesos. <br className="hidden md:inline" />Mejora los resultados de tu empresa.</h1>
				<p className="text-base md:text-lg mt-2 max-w-3xl mx-auto">
					NormaPro combina tecnología propia y consultoría especializada para ayudarte a reducir riesgos, simplificar la gestión y mejorar la eficiencia de tu organización.
				</p>
				<div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
				<button
					onClick={() => setOpenModal(true)}
					className="bg-gradient-to-r from-[#00b2e3] to-[#cca1dd] shadow-md text-white text-base md:text-lg px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
				>
					Solicita asesoramiento personalizado
				</button>
				<a
					href="#soluciones"
					className="border-2 border-[#010D3D] text-[#010D3D] text-base md:text-lg px-6 py-3 rounded-lg font-semibold hover:bg-[#010D3D] hover:text-white transition"
				>
					Descubre nuestras soluciones
				</a>
				</div>
			</div>

			{/* Composición de imágenes — Desktop */}
			<div className="hidden md:flex absolute bottom-20 w-full justify-center items-end gap-4 z-20 px-4">
				{heroImages.map((img, i) => (
					<Image
						key={img.src}
						src={`/main/${img.src}`}
						width={img.w}
						height={img.h}
						alt={`Pantalla ${i + 1} de la plataforma NormaPro`}
						sizes={img.sizes}
						priority={img.fadeInOrder === 1}
						className={`${img.size} ${img.z} ${img.offsetY} fade-in-up mx-[-280]`}
						style={{ animationDelay: `${img.fadeInOrder * 0.2}s` }}
					/>
				))}
				<div className="absolute w-full h-[50px] bottom-[-20px] bg-[#FFFFFF] z-40">
					<HeroUserCount />
				</div>
			</div>

			{/* Composición de imágenes — Móvil */}
			<div className="flex md:hidden relative w-full flex-col items-center z-20 px-4 mt-10 overflow-visible">
				<div className="relative w-full max-w-[340px] flex flex-col overflow-visible">
					{heroImagesMobile.map((img, i) => {
						const marginLeft = i === 0 ? '10px' : i === 1 ? '0px' : '-10px';
						return (
							<Image
								key={img.src}
								src={`/main/${img.src}`}
								width={img.w}
								height={img.h}
								alt={`Pantalla ${i + 1} de la plataforma NormaPro`}
								sizes="(min-width: 372px) 340px, 100vw"
								priority={i === 0}
								className="w-full fade-in-up shadow-lg"
								style={{
									animationDelay: `${img.fadeInOrder * 0.2}s`,
									marginTop: i === 0 ? '0' : '-110px',
									marginLeft: marginLeft,
									zIndex: i + 1,
									position: 'relative',
								}}
							/>
						);
					})}
				</div>
				<div className="relative w-full h-[50px] bg-[#FFFFFF] z-40 mt-6">
					<HeroUserCount />
				</div>
			</div>

			{/* Formulario contacto */}
			{openModal && (
				<Formulario onClose={() => setOpenModal(false)} />
			)}
		</section>
	);
};

export default MainHeroCarousel;