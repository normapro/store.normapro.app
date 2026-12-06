// Utilidades compartidas entre el detalle de noticia (cliente) y sus metadatos (servidor).

export const formatContentParagraphs = (content: unknown): string[] => {
	if (!content) {
		return [];
	}

	if (typeof content === 'string') {
		return content
			.split('\n')
			.map((line) => line.trim())
			.filter((line) => line.length > 0);
	}

	if (Array.isArray(content)) {
		return content.map((item) => String(item)).filter((line) => line.trim().length > 0);
	}

	if (typeof content === 'object') {
		return [JSON.stringify(content)];
	}

	return [String(content)];
};

// Id del vídeo a partir de las direcciones que admite la API: watch?v=, youtu.be/ y embed/.
export const youtubeId = (url?: string | null): string | null => {
	if (!url) {
		return null;
	}

	const match = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
	return match ? match[1] : null;
};

// Rutas de imagen de la API: con o sin barra inicial, o absolutas.
export const imageSrc = (src?: string | null): string => {
	if (!src) {
		return '';
	}

	return src.startsWith('/') || /^https?:\/\//.test(src) ? src : `/${src}`;
};

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

// "2026-11-17 00:00:00" → "17 de noviembre de 2026". Sin pasar por Date para no depender de la zona horaria.
export const formatFecha = (fecha?: string | null): string => {
	const match = fecha?.match(/^(\d{4})-(\d{2})-(\d{2})/);
	if (!match) {
		return fecha ?? '';
	}

	const mes = MESES[Number(match[2]) - 1];
	return mes ? `${Number(match[3])} de ${mes} de ${match[1]}` : fecha ?? '';
};
