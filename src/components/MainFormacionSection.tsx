"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ItemListFormacion } from "@/types/formacion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/pro-duotone-svg-icons";
import FormacionCard from "./formacionCard";

// Cursos destacados de Academia NormaPro (documento de optimización 6.4.5); la portada se toma de FormaPro
const cursosDestacados = [
  {
    materia: "Compliance penal",
    title: "Compliance esencial: lo que todo empleado debe saber",
    description: "Comprende los fundamentos del compliance penal y su relación con las responsabilidades de las personas en la organización.",
    claves: ["compliance", "empleado"],
  },
  {
    materia: "Medio ambiente",
    title: "Buenas prácticas para la gestión de residuos peligrosos",
    description: "Conoce buenas prácticas para organizar la gestión de residuos peligrosos y mejorar su seguimiento en la empresa.",
    claves: ["residuos", "peligrosos"],
  },
  {
    materia: "Seguridad industrial",
    title: "R. D. 487/2022: prevención y control de la legionelosis",
    description: "Conoce los requisitos para la prevención y el control de la legionelosis y su aplicación en la gestión de instalaciones.",
    claves: ["487", "legionelosis"],
  },
];

const normalizar = (texto: string) => texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

const MainFormacionSection = ({ isInstituto = false}: { isInstituto?: boolean }) => {
  const [formaciones, setFormacion] = useState<ItemListFormacion[]>([]);

  useEffect(() => {
    const fetchPacks = async () => {
      const response = await fetch("https://api.danubio.normapro.es/apps/store/formapro.php");
      const data = await response.json();
      setFormacion(data);
    };

    fetchPacks();
  }, []);

  const theme = {
    general: isInstituto ? "bg-[#010D3D]" : "bg-[#f7c5d5]",
    card: isInstituto ? "bg-gradient-to-r from-[#f7c4d5] to-[#e6cfec]" : "bg-[#f9d7e3]"
  }

  const destacados = cursosDestacados.map((curso) => {
    const encontrado = formaciones.find((formacion) =>
      curso.claves.every((clave) => normalizar(formacion.title || "").includes(clave))
    );
    return { ...curso, public_url: encontrado?.public_url || "" };
  });

  return (
    <div className={theme.general}>
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className={theme.card + " rounded-xl w-full mt-10 mb-10 " + (isInstituto ? "md:h-[460px] relative overflow-hidden" : "pb-8")}>
          {!isInstituto && <p className="text-center text-sm font-bold text-[#010D3D] pt-6">Formación</p>}
          <h2 className={"text-center text-[32px] font-black text-[#010D3D] mb-4 " + (isInstituto ? "mt-6" : "")}>{isInstituto ? "Formación" : "Academia NormaPro"}</h2>
          <p className="text-center text-[#010D3D] max-w-3xl mx-auto mb-6">
            {isInstituto ? "Navegamos contigo hacia una evolución tecnológica accesible, segura y sin barreras." : "Formación para comprender la normativa y aplicarla en tu empresa."}
          </p>
          {!isInstituto && (
            <p className="text-center text-sm text-[#010D3D] max-w-3xl mx-auto mb-6 px-4">
              Aprende con especialistas, refuerza los conocimientos de tu equipo y aprovecha los recursos y las herramientas de NormaPro para mejorar la gestión del cumplimiento.
            </p>
          )}

          <div className="flex justify-center mb-10">
            <Link
              href="/formacion"
              className={isInstituto
                ? "mt-4 bg-gradient-to-r from-[#00b2e3] to-[#cca1dd] shadow-md text-white px-4 py-2 rounded-lg font-bold hover:opacity-90 transition"
                : "border-2 border-[#010d3d] text-[#010d3d] px-4 py-2 rounded-lg font-bold hover:bg-[#010d3d] hover:text-white transition"}
            >
              {isInstituto ? <>Explora nuestros cursos <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></> : "Ver todos los cursos"}
            </Link>
          </div>

          {isInstituto ? (
            /* Cards en fila, alineadas abajo y centradas */
            <div className="flex flex-col items-center gap-[6px] px-4 pb-4 md:px-0 md:pb-0 md:absolute md:bottom-0 md:left-1/2 md:-translate-x-1/2 md:flex-row md:items-end">
              {formaciones.slice(0, 4).map((formacion) => (
                <FormacionCard key={formacion.id_curse} formacion={formacion} isInstituto={isInstituto} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4 md:px-8">
              {destacados.map((curso, index) => (
                <FormacionCard
                  key={curso.title}
                  formacion={{ id_curse: index, title: curso.title, description: curso.description, public_url: curso.public_url }}
                  materia={curso.materia}
                />
              ))}
            </div>
          )}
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
