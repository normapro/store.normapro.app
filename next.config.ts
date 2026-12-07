import type { NextConfig } from "next";

// Direcciones de la web antigua de NormaPro que siguen en Google (plan SEO del 30/10/2026): 301 a su página nueva.
const REDIRECCIONES_WEB_ANTIGUA: [string, string][] = [
  ["/compliance-penal", "/consultorias/compliance-penal"],
  ["/canal-de-denuncias", "/aplicaciones/canal-interno-comunicacion"],
  ["/gestor-documental", "/aplicaciones/gestor-documental"],
  ["/bpm", "/aplicaciones/bpm-suite"],
  ["/portal-del-empleado", "/aplicaciones/portal-del-empleado"],
  ["/ticketing", "/aplicaciones/ticketing"],
  ["/formapro", "/aplicaciones/formapro"],
  ["/compliance-tecnico", "/consultorias/cumplimiento-normativo"],
  ["/programa-digitalizacion-de-procesos-internos", "/consultorias/automatizacion-procesos"],
];

// Las redirecciones se aplican antes del middleware: no valen para los hosts del Instituto (INSTITUTO_HOSTS de src/libs/seo.ts).
const HOSTS_INSTITUTO = "(www\\.)?(institutodeinnovacion\\.es|inicie\\.normapro\\.es)|instituto\\.local";

const nextConfig: NextConfig = {
  images: {
    // La API local está en localhost: Next no optimiza imágenes de una dirección local salvo que se le permita (solo fuera de producción).
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "normaprostorage.blob.core.windows.net",
        pathname: "**", // acepta todos los paths
      },
      // Fuera de producción, las imágenes subidas desde el editor local las sirve la API local.
      ...(process.env.NODE_ENV !== "production"
        ? [{ protocol: "http" as const, hostname: "localhost", port: "3010", pathname: "/ficheros/**" }]
        : []),
    ],
  },
  allowedDevOrigins: ["normapro.local", "instituto.local"],
  async redirects() {
    return REDIRECCIONES_WEB_ANTIGUA.map(([source, destination]) => ({
      source: `${source}{/}?`,
      destination,
      permanent: true,
      missing: [{ type: "host" as const, value: HOSTS_INSTITUTO }],
    }));
  },
};

export default nextConfig;
