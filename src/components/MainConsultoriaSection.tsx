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


const MainConsultoriaSectionContent = ({ isInstituto = false }: { isInstituto?: boolean }) => {
  const [consultorias, setConsultorias] = useState<Consultoria[]>([]);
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
      const data = await response.json();
      setConsultorias(data);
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
            <Image
              src={consultoria.uriIcon ? rutaImagen(consultoria.uriIcon, "main") : "/main/default-icon.png"} 
              alt=""
              width={280}
              height={199}
              className="mx-auto object-contain mb-4 mt-4 h-[200px]"
            />  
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
