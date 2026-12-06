import type { Metadata } from "next";
import HomeNormapro from "@/components/home/HomeNormapro";
import { pageMetadata } from "@/libs/seo";

// Título y descripción para buscadores (plan SEO del 30/10/2026, portada). No cambian el texto visible del hero.
// La portada comparte segmento con el layout y no hereda la plantilla de título, por eso va completo.
export const metadata: Metadata = pageMetadata({
  titleWeb: "Software de cumplimiento normativo y sistemas de gestión ISO | NormaPro",
  description: "Plataforma para gestionar el cumplimiento normativo de tu empresa: ISO 9001, 14001, 45001, 27001, compliance penal UNE 19601, canal de denuncias, PRL, ESG. Más de 30 años. Pide una demo.",
  path: "/",
});

export default function Home() {
  return <HomeNormapro />;
}
