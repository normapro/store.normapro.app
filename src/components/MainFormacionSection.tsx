"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ItemListFormacion } from "@/types/formacion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/pro-duotone-svg-icons";
import FormacionCard from "./formacionCard";

const MainFormacionSection = ({ isInstituto = false}: { isInstituto?: boolean }) => {
  const [formaciones, setFormacion] = useState<ItemListFormacion[]>([]);

  useEffect(() => {
    const fetchPacks = async () => {
      const response = await fetch("https://api.danubio.normapro.es/apps/store/formapro.php");
      const data = await response.json();
      const limitedData = data.slice(0, 4);
      setFormacion(limitedData);
    };

    fetchPacks();
  }, []);

  const theme = {
    general: isInstituto ? "bg-[#010D3D]" : "bg-[#f7c5d5]",
    card: isInstituto ? "bg-gradient-to-r from-[#f7c4d5] to-[#e6cfec]" : "bg-[#f9d7e3]"
  }

  return (
    <div className={theme.general}>
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className={theme.card + " rounded-xl w-full md:h-[460px] mt-10 mb-10 relative overflow-hidden"}>
          {!isInstituto && <p className="text-center text-sm font-bold text-[#010D3D] mt-6">Formación</p>}
          <h2 className={"text-center text-[32px] font-black text-[#010D3D] mb-4 " + (isInstituto ? "mt-6" : "")}>{isInstituto ? "Formación" : "Academia NormaPro"}</h2>
          <p className="text-center text-[#010D3D] max-w-3xl mx-auto mb-6">
            {isInstituto ? "Navegamos contigo hacia una evolución tecnológica accesible, segura y sin barreras." : "Formación para comprender la normativa y aplicarla en tu empresa."}
          </p>

          <div className="flex justify-center mb-10">
            <Link
              href="/formacion"
              className="mt-4 bg-gradient-to-r from-[#00b2e3] to-[#cca1dd] shadow-md text-white px-4 py-2 rounded-lg font-bold hover:opacity-90 transition"
            >
              {isInstituto ? <>Explora nuestros cursos <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></> : "Ver todos los cursos"}
            </Link>
          </div>

          {/* Cards en fila, alineadas abajo y centradas */}
          <div className="flex flex-col items-center gap-[6px] px-4 pb-4 md:px-0 md:pb-0 md:absolute md:bottom-0 md:left-1/2 md:-translate-x-1/2 md:flex-row md:items-end">
            {formaciones.map((formacion) => (
              <FormacionCard key={formacion.id_curse} formacion={formacion} isInstituto={isInstituto} />
            ))}
          </div>
        </div>

        {/* Los usuarios de NormaPro ya tienen la formación normativa incluida: mismo destino que «Entrar» */}
        {!isInstituto && (
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 rounded-xl bg-[#f9d7e3] px-6 py-5 text-[#010D3D]">
            <div className="text-center md:text-left">
              <p className="font-bold">Formación normativa incluida para usuarios de NormaPro</p>
              <p className="text-sm">Accede a los cursos disponibles a través de FormaPro.</p>
            </div>
            <a
              href="https://danubio.normapro.es"
              className="rounded-lg bg-[#010D3D] px-5 py-2 font-bold text-white hover:bg-[#04176f] transition whitespace-nowrap"
            >
              Acceder a mi formación
            </a>
          </div>
        )}
      </section>
    </div>
  );
};

export default MainFormacionSection;
