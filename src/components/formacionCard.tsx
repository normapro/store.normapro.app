"use client";

import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCirclePlay } from "@fortawesome/pro-duotone-svg-icons";
import { ItemListFormacion } from "@/types/formacion";

type Props = {
  formacion: ItemListFormacion;
  isInstituto?: boolean;
  materia?: string;
};

const FormacionCard = ({ formacion, isInstituto = false, materia }: Props) => {
  /* En NormaPro: portada tal cual arriba y, debajo, materia, título completo y resumen; sin enlace hasta que existan las fichas de curso */
  if (!isInstituto) {
    return (
      <div className="flex flex-col h-full bg-white rounded-xl overflow-hidden shadow-md">
        {formacion.public_url && (
          <div className="relative w-full aspect-video">
            <Image
              src={formacion.public_url}
              alt={formacion.title}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div className="flex flex-col gap-2 p-5 text-[#010D3D]">
          {materia && (
            <span className="self-start rounded-full bg-[#f9d7e3] px-3 py-1 text-xs font-bold">{materia}</span>
          )}
          <h3 className="font-bold text-lg leading-tight">{formacion.title}</h3>
          <p className="text-sm">{formacion.description}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full md:w-[303px] h-[180px]  overflow-hidden transition-transform duration-300">
      {/* Imagen de fondo */}
      <Image
        src={formacion.public_url || "/main/default-icon.png"}
        alt={formacion.title}
        fill
        className="object-cover"
      />

      {/* Capa oscura */}
      <div className="absolute inset-0 bg-black/20 z-10" />

      {/* Logo del instituto */}
      <div className="absolute top-4 left-4 z-20">
        <Image
          src="/iconoInstituto.svg"
          alt="Logo Instituto"
          width={80}
          height={24}
        />
      </div>

      {/* Icono de play centrado */}
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <FontAwesomeIcon icon={faCirclePlay} className="text-white text-4xl opacity-90" />
      </div>

      {/* Texto inferior izquierdo */}
      <div className="absolute bottom-4 left-4 z-20">
        <h3 className="text-white font-bold text-lg leading-tight max-w-[80%]">
          {formacion.title}
        </h3>
      </div>

      {/* Icono pingüino esquina inferior derecha */}
      <div className="absolute bottom-3 right-3 z-20">
        <Image
          src="/iconopinguino@2x.png"
          alt="NormaPro"
          width={36}
          height={36}
          className="rounded-[12px] shadow-md"
        />
      </div>
    </div>
  );
};

export default FormacionCard;
