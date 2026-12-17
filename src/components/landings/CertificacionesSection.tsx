'use client';

import { FC } from 'react';
import { rutaImagen } from "@/libs/imagenes";

type Props = {
  title: string;
  subtitle?: string;
  pragma?: string;
  images: string[];
  miembros?: string[]; // logos de asociaciones: si llegan, se separan con los rótulos «Certificación» y «Miembros de»
};

const CertificacionesSection: FC<Props> = ({ title, subtitle, pragma, images, miembros }) => {
  return (
    <section className="max-w-5xl mx-auto w-full flex flex-col items-center justify-center py-20 px-6 md:px-12">
      <div className="text-center mb-16">
        <h2 className="text-[32px] md:text-[50px] font-black text-[#010d3d] mb-10">
          {title}
        </h2>
        {subtitle && <p className="text-[22px] font-extrabold text-[#7F859D]">{subtitle}</p>}
        {pragma && <p className="text-[18px] text-[#010d3d]">{pragma}</p>}
      </div>

      {miembros && miembros.length > 0 && (
        <p className="mb-6 text-sm font-semibold uppercase tracking-wide text-[#7F859D]">Certificación</p>
      )}
      <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-10">
        {images.map((src, i) => (
          <img
            key={i}
            src={rutaImagen(src, "certificaciones")}
            alt={`Certificación ${i + 1}`}
            className="h-auto max-h-[120px] w-auto object-contain"
        
          />
        ))}
      </div>

      {miembros && miembros.length > 0 && (
        <>
          <p className="mt-16 mb-6 text-sm font-semibold uppercase tracking-wide text-[#7F859D]">Miembros de</p>
          <div className="flex flex-wrap justify-center items-center gap-20">
            {miembros.map((src, i) => (
              <img
                key={i}
                src={rutaImagen(src, "certificaciones")}
                alt={`Asociación ${i + 1}`}
                className="h-auto max-h-[120px] w-auto object-contain"
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default CertificacionesSection;
