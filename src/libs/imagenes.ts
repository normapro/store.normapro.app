import { resolvePublicImage } from "./seo";

// Imagen que viene de la API. Una dirección completa (subida desde el editor a la biblioteca) se usa tal cual;
// un nombre suelto se sigue buscando en su carpeta de public/, como hasta ahora. Sin valor devuelve la carpeta,
// para que next/image no falle por quedarse sin src.
export const rutaImagen = (valor: string | null | undefined, carpeta = ""): string =>
	resolvePublicImage(valor, carpeta) ?? (carpeta ? `/${carpeta}/` : "/");

// true si la imagen viene de la biblioteca del editor (dirección completa) y no de public/.
export const esImagenSubida = (valor: string | null | undefined): boolean => /^https?:\/\//.test(valor?.trim() ?? "");
