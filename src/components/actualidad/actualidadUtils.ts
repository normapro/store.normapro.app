// Utilidades compartidas entre el detalle de noticia (cliente), sus metadatos (servidor) y la rejilla de noticias.

export const buildImageSrc = (imagen: string): string => {
	if (!imagen) {
		return '/main/no-image.png';
	}

	if (imagen.startsWith('http://') || imagen.startsWith('https://') || imagen.startsWith('/')) {
		return imagen;
	}

	return `/${imagen}`;
};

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
