export type TipoActualidad = 'noticia' | 'video' | 'articulo';

export interface ImagenGaleria {
  src: string;
  alt: string | null;
}

export interface EventoActualidad {
  fecha: string | null;
  lugar: string | null;
  organizador: string | null;
}

export interface Actualidad {
  id_noticia: number;
  slug: string;
  imagen: string;
  fecha: string;
  title: string;
  content: unknown;
  categoria: string | null;
  id_pack: number | null;
  id_soluciones: number[] | null;
  // Modelos de entrada (CN.5). Opcionales: la API anterior no los envía y las noticias antiguas los traen vacíos.
  tipo?: TipoActualidad;
  entradilla?: string | null;
  pie_foto?: string | null;
  url_original?: string | null;
  video_url?: string | null;
  galeria?: ImagenGaleria[] | null;
  evento?: EventoActualidad | null;
  puntos_clave?: string[] | null;
  cita?: string | null;
  cita_autor?: string | null;
  cuerpo_html?: string | null;
}
