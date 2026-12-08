'use client';
import React, { useEffect, useState } from "react";
import Formulario from "@/components/Formulario";
import Lottie from "lottie-react";
import { useSiteRef } from "@/context/SiteContext";
import { rutaImagen } from "@/libs/imagenes";


type HeroSectionProps = {
  title?: string;
  claim?: string[] | string;
  pragma?: string[] | string;
  cta?: string;
  imgType?: "lottie" | "img";
  imgUrl?: string;
  backgroundImg?: string;
  backgroundRepeat?: string;
  backgroundSize?: string;
  backgroundPositionX?: string;
};

const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  claim = [],
  pragma = [],
  cta,
  imgType = "img",
  imgUrl = "",
  backgroundImg,
  backgroundRepeat = "no-repeat",
  backgroundSize = "cover",
  backgroundPositionX = "center",
  
}) => {
  const ref = useSiteRef();
  const isInstituto = ref === "instituto";
  const colors: string[] = isInstituto ? ["#ffffff", "#ffffff"] : ["#010d3d", "#797f98"];
  const weights = ["semibold", "bold"];
  const [animationData, setAnimationData] = useState<any>(null);

  const normalizeTextList = (value: string[] | string | undefined) => {
    if (Array.isArray(value)) return value;
    if (typeof value === "string" && value.trim().length > 0) return [value];
    return [];
  };

  const claimList = normalizeTextList(claim);
  const pragmaList = normalizeTextList(pragma);

  const isExternal = imgUrl.startsWith("http");
  const finalUrl =
    imgType === "lottie" && !isExternal
      ? `/lotties/${imgUrl}.json`
      : imgUrl;

  useEffect(() => {
    if (imgType === "lottie") {
      fetch(finalUrl)
        .then((res) => res.json())
        .then(setAnimationData)
        .catch(console.error);
    }
  }, [finalUrl, imgType]);

  const [openModal, setOpenModal] = useState(false);

  const theme = {
    general: isInstituto ? "bg-[#010D3D]" : "bg-[#FFFFFF]",
    button: isInstituto ? "bg-gradient-to-r from-[#00b2e3] to-[#cca1dd]" : "bg-[#010D3D] hover:bg-[#04176f]",
  }

  return (
    <div className={theme.general + " w-full"}>
    <section className="max-w-7xl mx-auto w-full px-6 py-12 flex flex-col-reverse lg:flex-row items-center justify-between gap-8">
      <div className= "flex-1">
        {title && <h4 className="text-[30px] font-[900] text-gray-500 mb-2">{title}</h4>}
        {claimList.length > 0 && (
          <h1 className="text-[43px] font-[900] leading-snug mb-4">
            {claimList.map((text, i) => (
              <span key={i} style={{ color: colors[i % colors.length] }}>
                {text + " "}
              </span>
            ))}
          </h1>
        )}
        {pragmaList.length > 0 && (
          <p className={`text-lg ${isInstituto ? "text-white" : ""} mb-6`}>
            {pragmaList.map((text, i) => (
              <span key={i} style={{ fontWeight: weights[i % weights.length] }}>
                {text + " "}
              </span>
            ))}
          </p>
        )}
        {cta && (
          <button
            onClick={() => setOpenModal(true)}
            className={theme.button + " text-white font-bold px-6 py-3 rounded-xl shadow-md transition"}
          >
            {cta}
          </button>
        )}
      </div>

      <div className="flex-1 flex justify-center " >
        {imgType === "lottie" && animationData ? (
          <div className="max-w-md w-full h-auto" 
            style={{ backgroundImage: `url(${rutaImagen(backgroundImg, "apps")})`, backgroundSize: backgroundSize, backgroundPositionX: backgroundPositionX, backgroundRepeat: backgroundRepeat }}
          >
            <Lottie animationData={animationData} loop={true}  />
          </div>
        ) : imgType === "img" && finalUrl ? (
          <div
            className="max-w-md w-full h-auto"
            style={
              backgroundImg
                ? {
                    backgroundImage: `url(${rutaImagen(backgroundImg)})`,
                    backgroundSize,
                    backgroundPositionX,
                    backgroundRepeat,
                  }
                : undefined
            }
          >
            <img src={finalUrl} alt="Ilustración principal" className="max-w-md w-full h-auto" />
          </div>
        ) : null}
      </div>

      {/* Formulario contacto */}
      {openModal && (
        <Formulario onClose={() => setOpenModal(false)} />
      )}
    </section>
    </div>
  );
};

export default HeroSection;
