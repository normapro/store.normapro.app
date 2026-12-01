"use client";

import Image from "next/image";
import { useState } from "react";
import { logoDimensions, LogoType } from "@/libs/logovars";

interface Props {
  logoName: string;
  logoType: LogoType;
  clienteName: string;
  theme?: string;
}

const ImageLogoCliente = ({ logoName, logoType, clienteName, theme = "light" }: Props) => {
  const dimensions = logoDimensions[logoType];
  // Si un cliente no tiene logo en blanco, se usa el de color en vez de dejar la imagen rota
  const [sinVersionBlanca, setSinVersionBlanca] = useState(false);

  if (!dimensions) {
    console.warn(`LogoType "${logoType}" no es válido. Usando dimensiones por defecto.`);
    return (
      <Image
        src={`/logos/${logoName}`}
        alt={`Logo de ${clienteName}`}
        width={100}
        height={100}
        style={{ maxWidth: 100, maxHeight: 100, height: "auto", objectFit: "contain" }}
      />
    );
  }

  const { maxWidth, maxHeight } = dimensions;

  const ruta = theme === "dark" && !sinVersionBlanca ? "/logos/white/" : "/logos/";

  return (
    <Image
      src={`${ruta}${logoName}`}
      alt={`Logo de ${clienteName}`}
      onError={() => setSinVersionBlanca(true)}
      width={maxWidth}
      height={maxHeight}
      style={{ maxWidth, maxHeight, height: "auto", objectFit: "contain" }}
    />
  );
};


export default ImageLogoCliente;