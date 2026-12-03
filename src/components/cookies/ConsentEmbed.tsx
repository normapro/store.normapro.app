"use client";

import Image from "next/image";
import { cloneElement, isValidElement, ReactNode, useState } from "react";
import { getConsent, openCookieSettings, saveConsent, useCookieConsent } from "@/libs/cookieConsent";

interface Props {
  provider: "YouTube" | "Google Maps";
  // Clases del hueco que ocupa el iframe, para que el aviso tenga el mismo tamaño.
  className?: string;
  children: ReactNode;
}

// Muestra un iframe de terceros solo si el usuario ha aceptado el contenido de terceros.
// Mientras tanto, ocupa su hueco con un aviso para cargarlo (con la portada si es un vídeo).
export default function ConsentEmbed({ provider, className = "", children }: Props) {
  const consent = useCookieConsent();
  const [reproducir, setReproducir] = useState(false);

  // La dirección del vídeo es el src del iframe hijo: así no hay que pasarla dos veces.
  const embedUrl = isValidElement<{ src?: string }>(children) ? children.props.src : undefined;

  if (consent?.media) {
    if (reproducir && embedUrl && isValidElement<{ src?: string }>(children)) {
      const separador = embedUrl.includes("?") ? "&" : "?";
      return cloneElement(children, { src: `${embedUrl}${separador}autoplay=1` });
    }
    return <>{children}</>;
  }

  const aceptar = () => {
    saveConsent({ analytics: getConsent()?.analytics ?? false, media: true });
    setReproducir(true);
  };

  const idVideo = embedUrl?.match(/\/embed\/([\w-]+)/)?.[1];

  if (idVideo) {
    return (
      <div className={`${className} relative bg-[#010d3d]`}>
        {/* Con next/image la descarga la hace el servidor de Next: el navegador no contacta con Google antes del consentimiento. */}
        <Image
          src={`https://i.ytimg.com/vi/${idVideo}/hqdefault.jpg`}
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#010d3d]/60 text-white text-center p-4">
          <p className="text-sm max-w-md">
            Este vídeo se carga desde <span className="font-bold">{provider}</span>, que instala sus propias cookies.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={aceptar}
              className="px-4 py-2 rounded-lg bg-white text-[#010d3d] text-sm font-bold hover:opacity-90"
            >
              Aceptar y ver
            </button>
            <button
              type="button"
              onClick={openCookieSettings}
              className="px-4 py-2 rounded-lg border-2 border-white text-sm font-bold hover:bg-white hover:text-[#010d3d]"
            >
              Configurar cookies
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${className} flex flex-col items-center justify-center gap-3 bg-[#eef1f6] text-[#010d3d] text-center p-4`}>
      <p className="text-sm max-w-md">
        Este contenido se carga desde <span className="font-bold">{provider}</span>, que instala sus propias cookies.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={aceptar}
          className="px-4 py-2 rounded-lg bg-[#010d3d] text-white text-sm font-bold hover:opacity-90"
        >
          Aceptar y ver
        </button>
        <button
          type="button"
          onClick={openCookieSettings}
          className="px-4 py-2 rounded-lg border-2 border-[#010d3d] text-sm font-bold hover:bg-[#010d3d] hover:text-white"
        >
          Configurar cookies
        </button>
      </div>
    </div>
  );
}
