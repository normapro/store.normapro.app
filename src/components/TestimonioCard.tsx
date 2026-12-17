import Image from "next/image";
import { TestimonioConCliente } from "@/types/testimonio";
import ImageLogoCliente from "./shared/ImageLogoCliente";

const TestimonioCard = ({
  id_testimonio,
  description,
  persona,
  cargo,
  cliente,
}: TestimonioConCliente) => {
  return (
    <div className="bg-[#f2f2f5] rounded-xl text-center flex h-full flex-col justify-start px-6 py-8">

      {/* Logo del cliente: arriba, en un hueco de la altura del logo más alto para que todos queden en la misma línea */}
      <div className="flex h-[100px] items-center justify-center">
       
         <ImageLogoCliente
            logoName={cliente.logo}
            logoType={cliente.logoType}
            clienteName={cliente.description}
          />

      </div>

      {/* Descripción del testimonio: centrada en el espacio entre el logo y la firma */}
      <div className="my-6 flex flex-1 items-center justify-center">
        <p className="text-[#010D3D] font-mulish italic font-bold text-[16px] leading-[22px] whitespace-pre-line">
          {description}
        </p>
      </div>

      {/* Datos de la persona */}
      <div className="text-[#010D3D] font-mulish text-[13px]">
        <p className="font-semibold">{persona}</p>
        <p>{cargo}</p>
        <p className="uppercase font-bold">{cliente.description}</p>
      </div>
    </div>
  );
};

export default TestimonioCard;
