import type { Metadata } from "next";
import Page, { generateMetadata as metadataTienda } from "@/app/sites/normapro/soluciones/[ambito]/sector/[sector]/[slugSolucion]/page";
import { canonicalEnNormapro } from "@/libs/seo";

// Página de la tienda dentro del Instituto: el layout del Instituto pone el menú, el pie y el título.
export async function generateMetadata(props: Parameters<typeof metadataTienda>[0]): Promise<Metadata> {
  return canonicalEnNormapro(await metadataTienda(props));
}

export default Page;
