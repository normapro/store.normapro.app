import type { Metadata } from "next";
import { redirect } from "next/navigation";
import SolutionsHero from "@/components/SolutionsHero";
import AmbitosTabs from "@/components/AmbitosTabs";
import MainTestimoniosSection from "@/components/MainTestimoniosSection";
import HistoriasClientesSection from "@/components/landings/HistoriasClientesSection";
import CtaDiagnosticoSection from "@/components/soluciones/CtaDiagnosticoSection";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/libs/seo";
import { getAmbitos } from "@/services/storeService";

type Props = {
  params: Promise<{ ambito: string }>;
};

// Título y descripción de cada ámbito para buscadores (plan SEO del 30/10/2026, páginas de categoría).
// Van en código hasta que el ámbito tenga titleweb en el editor; un ámbito que no esté aquí usa su nombre y su textoweb.
const SEO_AMBITOS: Record<string, { titleWeb: string; description: string }> = {
  "gestion-de-calidad": {
    titleWeb: "Software ISO 9001: gestión de la calidad digitalizada | NormaPro",
    description: "Software de gestión de calidad ISO 9001: control documental, no conformidades, auditorías internas, indicadores, proveedores y revisión por la dirección en una plataforma. Demo gratuita.",
  },
  "medio-ambiente": {
    titleWeb: "Software ISO 14001 y cumplimiento legal ambiental | NormaPro",
    description: "Identifica tus requisitos legales ambientales (residuos, vertidos, emisiones, ruido, autorizaciones) y gestiona ISO 14001 con evidencias, alertas y auditorías. Más de 30 años en cumplimiento ambiental.",
  },
  "prevencion-de-riesgos-laborales": {
    titleWeb: "Software PRL e ISO 45001: seguridad y salud digitalizada | NormaPro",
    description: "Software de prevención de riesgos laborales: formación, EPI, inspecciones, investigación de accidentes, CAE y contratistas, vigilancia de la salud e ISO 45001. Pide una demo.",
  },
  "instalaciones-y-equipos": {
    titleWeb: "Cumplimiento legal de instalaciones y equipos: inspecciones reglamentarias | NormaPro",
    description: "Controla las inspecciones periódicas obligatorias de equipos a presión, instalaciones eléctricas, contraincendios, APQ, RITE, frigoríficas y legionella con alertas y evidencias.",
  },
  "seguridad-alimentaria": {
    titleWeb: "Software de seguridad alimentaria: APPCC, ISO 22000, IFS y BRC | NormaPro",
    description: "Digitaliza el APPCC, el control de proveedores, los registros y las auditorías de seguridad alimentaria (ISO 22000, IFS, BRCGS, SANDACH) con trazabilidad completa.",
  },
  "sanitario": {
    titleWeb: "Cumplimiento normativo en centros sanitarios y clínicas | NormaPro",
    description: "Registros de esterilización, temperaturas, legionella, plagas, equipos y radiaciones en clínicas dentales, centros sanitarios y laboratorios, listos para inspección.",
  },
  "compliance-penal": {
    titleWeb: "Software de compliance penal UNE 19601 y canal de denuncias | NormaPro",
    description: "Sistema de gestión de compliance penal según UNE 19601:2025 e ISO 37301: mapa de riesgos penales, controles, canal de denuncias Ley 2/2023, formación e informe anual. Modelo certificado.",
  },
  "sostenibilidad-esg": {
    titleWeb: "Software ESG y reporte de sostenibilidad: CSRD, VSME, huella de carbono | NormaPro",
    description: "Gestiona datos ESG, doble materialidad, huella de carbono e informes de sostenibilidad (CSRD, ESRS, VSME) con trazabilidad para auditoría.",
  },
  "recursos-humanos": {
    titleWeb: "Portal del empleado y gestión documental de RRHH | NormaPro",
    description: "Portal del empleado con firma de nóminas y documentos, control horario, ausencias, formación, EPI y expedientes, integrado con el cumplimiento normativo de la empresa.",
  },
  "relacion-con-clientes-proveedores-y-colaboradores": {
    titleWeb: "Homologación de proveedores, CAE y gestión de reclamaciones | NormaPro",
    description: "Homologa y evalúa proveedores, coordina contratistas (CAE), gestiona quejas y reclamaciones y comparte documentación con clientes y colaboradores.",
  },
  "proteccion-de-datos": {
    titleWeb: "Software de cumplimiento RGPD y LOPDGDD | NormaPro",
    description: "Gestiona derechos de los interesados, brechas de seguridad, riesgos, formación y evidencias de protección de datos para auditorías.",
  },
  "seguridad-de-la-informacion": {
    titleWeb: "Software ISO 27001 y ENS: seguridad de la información | NormaPro",
    description: "Análisis de riesgos, controles, incidencias, activos, continuidad de negocio e información documentada para ISO 27001, ENS y NIS2.",
  },
};

// "all" muestra el mismo listado que /soluciones.
async function getAmbitoData(slug: string) {
  if (slug === "all") return { esTodos: true, ambito: null, existe: true };
  const ambitos = await getAmbitos();
  const ambito = ambitos.find((item) => item.slug === slug) ?? null;
  // Si la API no responde (lista vacía) no se considera inexistente.
  return { esTodos: false, ambito, existe: Boolean(ambito) || ambitos.length === 0 };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ambito: slug } = await params;
  const { esTodos, ambito } = await getAmbitoData(slug);

  if (esTodos) return pageMetadata({ title: "Soluciones", path: "/soluciones" });

  const seo = SEO_AMBITOS[slug];

  return pageMetadata({
    titleWeb: seo?.titleWeb,
    title: ambito?.description,
    description: seo?.description ?? ambito?.textoweb,
    path: `/soluciones/${slug}`,
  });
}

const ListaDeSoluciones = async ({ params }: Props) => {
  const { ambito: slug } = await params;
  const { esTodos, ambito, existe } = await getAmbitoData(slug);

  // Igual que las rutas desconocidas del sitio, un ámbito inexistente vuelve a la home.
  if (!existe) redirect("/");

  const steps = [
    { name: "Inicio", path: "/" },
    { name: "Soluciones", path: "/soluciones" },
    ...(!esTodos && ambito ? [{ name: ambito.description.trim(), path: `/soluciones/${slug}` }] : []),
  ];

  return (
    <main>
      <JsonLd data={breadcrumbJsonLd(steps)} />
      <SolutionsHero />
      <section>
        <AmbitosTabs sectorSlug={null} ambitoSlug={slug || "all"} />
      </section>
      <MainTestimoniosSection soloOpiniones={true} />
      <HistoriasClientesSection soloUnaHistoria={true} />

      <CtaDiagnosticoSection />
    </main>
  );
};

export default ListaDeSoluciones;
