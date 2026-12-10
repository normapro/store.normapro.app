// components/MainConsultoriaSection.tsx
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {Consultoria} from "@/types/consultoria";
import API_ENDPOINTS from "@/config/api";
import Formulario from "@/components/Formulario";
import { Suspense } from "react";
import { rutaImagen } from "@/libs/imagenes";
import Lottie from "lottie-react";
import { useInView } from "react-intersection-observer";

// Animación de la cabecera (HeroSection) de una consultoría, con el fondo que lleva detrás en su página.
type AnimacionHero = {
  imgType?: string;
  imgUrl: string;
  backgroundImg?: string;
};

type BloqueLanding = { tipo: string; data?: AnimacionHero };

// La animación con la que empieza la página de la consultoría, o null si no tiene.
const animacionDeLaPagina = async (slug: string): Promise<AnimacionHero | null> => {
  const response = await fetch(`${API_ENDPOINTS.CONSULTORIA}/${encodeURIComponent(slug)}`);
  if (!response.ok) return null;
  const data: { contenidos?: BloqueLanding[] } = await response.json();
  const hero = data.contenidos?.find((bloque) => bloque.tipo === "HeroSection" && bloque.data?.imgType === "lottie" && bloque.data?.imgUrl);
  return hero?.data ?? null;
};

// Descarga la animación y la arranca cuando la tarjeta aparece en pantalla.
const AnimacionAlVer = ({ animacion }: { animacion: AnimacionHero }) => {
  const url = animacion.imgUrl.startsWith("http") ? animacion.imgUrl : `/lotties/${animacion.imgUrl}.json`;
  const [ref, inView, entry] = useInView({ triggerOnce: true, threshold: 0.3 });
  const [animationData, setAnimationData] = useState<object | null>(null);
  const [escala, setEscala] = useState(1);

  // Si el dibujo ocupa poco alto de su lienzo (el de automatización es apaisado), se amplía con su mancha, como mucho 1,5 veces.
  const ajustarTamano = () => {
    const svg = entry?.target.querySelector("svg");
    const dibujo = svg?.querySelector("g");
    if (!svg || !dibujo) return;
    const alto = dibujo.getBBox().height / svg.viewBox.baseVal.height;
    setEscala(Math.min(1.5, Math.max(1, 0.7 / alto)));
  };

  useEffect(() => {
    if (!inView) return;
    fetch(url)
      .then((res) => res.json())
      .then(setAnimationData)
      .catch(console.error);
  }, [inView, url]);

  return (
    <div
      ref={ref}
      className="mx-auto mb-4 mt-4 h-[200px] w-full max-w-[280px]"
      style={{
        backgroundImage: animacion.backgroundImg ? `url(${rutaImagen(animacion.backgroundImg, "apps")})` : undefined,
        // En la tarjeta el hueco es más bajo que en la página: la mancha entera, centrada.
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        transform: `scale(${escala})`,
      }}
    >
      {animationData && <Lottie animationData={animationData} loop={true} onDOMLoaded={ajustarTamano} style={{ height: "100%" }} />}
    </div>
  );
};


const MainConsultoriaSectionContent = ({ isInstituto = false }: { isInstituto?: boolean }) => {
  const [consultorias, setConsultorias] = useState<Consultoria[]>([]);
  const [animaciones, setAnimaciones] = useState<Record<string, AnimacionHero | null>>({});
  const [openModal, setOpenModal] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const consultoriaParam = searchParams.get("consultoria");
  const consultoriaElegida = consultorias.find((c) => String(c.id_consultoria) === consultoriaParam);

  useEffect(() => {
    setOpenModal(Boolean(consultoriaParam));
  }, [consultoriaParam]);

  useEffect(() => {
    const fetchConsultorias = async () => {
      const response = await fetch(`${API_ENDPOINTS.CONSULTORIA}`);
      const data: Consultoria[] = await response.json();
      setConsultorias(data);

      // Cada tarjeta lleva la misma animación que abre la página de su consultoría.
      const heros = await Promise.all(data.map((c) => animacionDeLaPagina(c.slug).catch(() => null)));
      setAnimaciones(Object.fromEntries(data.map((c, i) => [c.slug, heros[i]])));
    };

    fetchConsultorias();
  }, []);

  const handleOpenContact = (consultoriaId: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("consultoria", String(consultoriaId));
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleCloseContact = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("consultoria");
    const nextQuery = params.toString();
    const nextUrl = nextQuery ? `${pathname}?${nextQuery}` : pathname;
    router.push(nextUrl, { scroll: false });
    setOpenModal(false);
  };

  const theme = {
    general: isInstituto ? "bg-[#010D3D] text-[#FFFFFF]" : "bg-[#F2F2F5] text-[#010D3D]",
    cards: isInstituto ? "bg-[#343d64]" : "bg-[#FFFFFF]",
    title: isInstituto ? "Programas de consultoría" : "Consultoría estratégica",
    description: isInstituto ? "Completos programas de consultoría dirigidos por un equipo de profesionales con más de 20 años de experiencia y especializados en Ingeniería y Compliance." : "Te acompañamos a diseñar, implantar y mejorar tus sistemas de gestión y procesos de negocio, combinando conocimiento experto y tecnología NormaPro."
  }

  return (
    <div className={theme.general}>
    <section className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-center text-[32px] font-black mb-4">{theme.title}</h2>
      <p className="text-center max-w-3xl mx-auto mb-6">
        {theme.description}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {consultorias.map((consultoria) => (
          <div
            key={consultoria.id_consultoria}
            className={theme.cards + " p-6 rounded-xl flex flex-col"}
          >
            {!(consultoria.slug in animaciones) ? (
              <div className="mb-4 mt-4 h-[200px]" />
            ) : animaciones[consultoria.slug] ? (
              <AnimacionAlVer animacion={animaciones[consultoria.slug] as AnimacionHero} />
            ) : (
            <Image
              src={consultoria.uriIcon ? rutaImagen(consultoria.uriIcon, "main") : "/main/default-icon.png"} 
              alt=""
              width={280}
              height={199}
              className="mx-auto object-contain mb-4 mt-4 h-[200px]"
            />
            )}
            <h3 className="text-[24px] font-extrabold mb-2 ">{consultoria.description}</h3>
            <p className="text-sm flex-1">{consultoria.shortDescription}</p>
            <div className="flex flex-col gap-3 text-sm font-semibold sm:flex-row sm:items-center sm:justify-between mt-6">
              <Link
                href={isInstituto ? `https://www.normapro.es/consultorias/${consultoria.slug}?ref=instituto` : `/consultorias/${consultoria.slug}`} className="underline font-bold"
                target={isInstituto ? "_blank" : undefined} rel={isInstituto ? "noopener noreferrer" : undefined}
              >
                Saber más
              </Link>
              <button
                type="button"
                onClick={() => handleOpenContact(consultoria.id_consultoria)}
                className="bg-gradient-to-r from-[#00b2e3] to-[#cca1dd] text-white px-4 py-2 rounded-lg text-center"
              >
                Solicitar reunión
              </button>
            </div>
          </div>
        ))}
      </div>

      {openModal && <Formulario onClose={handleCloseContact} interes={consultoriaElegida ? { tipo: "consultoria", texto: consultoriaElegida.description } : undefined} />}
    </section>
    </div>
  );
};

const MainConsultoriaSection = ({ isInstituto = false }: { isInstituto?: boolean}) => (
  <Suspense fallback={null}>
    <MainConsultoriaSectionContent isInstituto={isInstituto} />
  </Suspense>
);

export default MainConsultoriaSection;
