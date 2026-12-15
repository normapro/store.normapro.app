'use client';
import InformesGridSection from "@/components/informes/InformesGridSection";
import MainAplicacionesSection from "@/components/MainAplicacionesSection";
import MainConsultoriaSection from "@/components/MainConsultoriaSection";
import MainFormacionSection from "@/components/MainFormacionSection";
import MainHeroCarousel from "@/components/MainHeroCarousel";
import MainTestimoniosSection from "@/components/MainTestimoniosSection";
import MainEventosSection from "@/components/MainEventosSection";
import ClientCarousel from "@/components/shared/ClientCarousel";
import FadeInOnScroll from "@/utils/FadeInOnScroll";
import { motion, useScroll, useTransform } from "framer-motion";
import ActualidadGridSection from "@/components/ActualidadGridSection";
import Link from "next/link";
import MainPacksSection from "@/components/MainPacksSection";
import ConsentEmbed from "@/components/cookies/ConsentEmbed";

export default function HomeNormapro() {
  // Los hielos de fondo: fijos a la pantalla, se mueven solo al hacer scroll y asoman por las partes blancas.
  const { scrollYProgress } = useScroll();
  const bajaIzquierdo = useTransform(scrollYProgress, [0, 1], ["0vh", "35vh"]);
  const subeDerecho = useTransform(scrollYProgress, [0, 1], ["0vh", "-55vh"]);
  const giro = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const giroContrario = useTransform(giro, (grados) => -grados);

  return (
    <section>
      <motion.div
        className="pointer-events-none fixed -left-[16vw] top-[30vh] -z-10 hidden aspect-[1032/904] w-[32vw] bg-contain bg-no-repeat md:block"
        style={{ backgroundImage: "url(/main/hielo1.png)", y: bajaIzquierdo, rotate: giro }}
      />
      <motion.div
        className="pointer-events-none fixed -bottom-[12vh] -right-[8vw] -z-10 hidden aspect-[1032/904] w-[32vw] bg-contain bg-no-repeat md:block"
        style={{ backgroundImage: "url(/main/hielo1.png)", y: subeDerecho, rotate: giroContrario }}
      />
      <MainHeroCarousel />
      <ClientCarousel scope="all" claim={""} />

      {/* Parallax visual con fondo fijo */}
      <section
        className="relative h-[100vh] bg-fixed bg-center bg-cover bg-gradient-to-b from-[#63d7cc] to-[#02b2e2]"
      >
        <div className="h-100 bg-[#11111100]">


        </div>

        <div className="sticky top-1/2 transform -translate-y-1/2 flex items-center justify-center h-0 mb-100">

          <motion.div
            className="z-10 w-full text-white text-center px-4 p-6 rounded-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="mx-auto max-w-3xl text-4xl text-[#010d3d] font-bold">
              Descubre en este <strong>vídeo</strong> cómo <strong>NormaPro</strong> puede ayudar a tu empresa
            </h2>
            <div className="w-full max-w-[min(72rem,max(48rem,calc((100vh-27rem)*16/9)))] mx-auto mt-20 md:mt-14 aspect-video rounded-xl overflow-hidden shadow-xl mb-20">
              
              <ConsentEmbed provider="YouTube" className="w-full h-full">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/FfNU5vjTA8E?si=1ufDrZCyUSYRPSvX"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
              </ConsentEmbed>
            </div>
          </motion.div>
        </div>
      </section>

      <FadeInOnScroll>
        <MainPacksSection />
      </FadeInOnScroll>

      <FadeInOnScroll>
        <MainConsultoriaSection />
      </FadeInOnScroll>

      <FadeInOnScroll>
        <MainAplicacionesSection />
      </FadeInOnScroll>

      <FadeInOnScroll>
        <MainFormacionSection />
      </FadeInOnScroll>

      <FadeInOnScroll>
        <MainTestimoniosSection />
      </FadeInOnScroll>

      <FadeInOnScroll>
        <MainEventosSection />
      </FadeInOnScroll>

      <FadeInOnScroll >
        <div className="bg-[#F3F4F4] pt-2">
          <section className="max-w-7xl mx-auto px-6 mt-10">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-extrabold text-[#010d3d]">
                Actualidad
              </h2>
              <Link
                href="/actualidad"
                className="text-l font-bold text-[#010d3d] underline underline-offset-4"
              >
                Ver toda la actualidad
              </Link>
            </div>
            <div className="mt-8">
              <ActualidadGridSection
                onlyLatest={true}
                hideDescriptionAndReadMore={true}
              />
            </div>
          </section>
        </div>
      </FadeInOnScroll>

      <FadeInOnScroll >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <header className="pb-4 flex items-center justify-between gap-4">
            <h2 className="text-3xl font-extrabold text-[#010d3d]">Informes</h2>
            <Link
              href="/informes"
              className="text-l font-bold text-[#010d3d] underline underline-offset-4"
            >
              Ver todos los informes
            </Link>
          </header>

          <InformesGridSection showOnlyLastThree />
        </div>
      </FadeInOnScroll>
    </section>
  );
}
