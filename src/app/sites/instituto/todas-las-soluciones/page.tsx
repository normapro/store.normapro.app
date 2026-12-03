import Page, { metadata as metadataTienda } from "@/app/sites/normapro/todas-las-soluciones/page";
import { canonicalEnNormapro } from "@/libs/seo";

// Página de la tienda dentro del Instituto: el layout del Instituto pone el menú, el pie y el título.
export const metadata = canonicalEnNormapro(metadataTienda);

export default Page;
