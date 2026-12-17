

'use client';

import API_ENDPOINTS from '@/config/api';
import { Actualidad, ImagenGaleria } from '@/types/actualidad';
import { ItemListPack } from '@/types/pack';
import { ItemListSolucion } from '@/types/solucion';
import { faBookOpen, faCircleDot, faFolderOpen, faGear, faMicrochip, faUserTie, faXmarkCircle } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import ActualidadGridSection from '@/components/ActualidadGridSection';
import { formatContentParagraphs, formatFecha, imageSrc, youtubeId } from '@/components/actualidad/actualidadUtils';
import ConsentEmbed from '@/components/cookies/ConsentEmbed';
import { rutaImagen } from "@/libs/imagenes";

type SolucionRelacionada = ItemListSolucion & {
	href: string | null;
};

const parseCategorias = (categoria: string | null): string[] => {
	if (!categoria) {
		return [];
	}

	const trimmed = categoria.trim();
	if (!trimmed) {
		return [];
	}

	if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
		try {
			const parsed = JSON.parse(trimmed);
			if (Array.isArray(parsed)) {
				return parsed.map((item) => String(item).trim()).filter((item) => item.length > 0);
			}
		} catch {
			// Continua con el parseo por separadores
		}
	}

	return trimmed
		.split(/[,|;]+/)
		.map((item) => item.trim())
		.filter((item) => item.length > 0);
};

const iconForSolution = (index: number) => {
	const iconSet = [
		faBookOpen,
		faFolderOpen,
		faCircleDot,
		faXmarkCircle,
		faGear,
		faMicrochip,
	];

	return iconSet[index % iconSet.length];
};

type Props = {
	noticia: Actualidad;
	// Cuerpo del artículo ya limpio en el servidor (vacío si la noticia es de párrafos).
	cuerpoHtml?: string;
};

const etiquetaTipo = { noticia: 'Noticia', video: 'Noticia · Vídeo', articulo: 'Contenido' } as const;

// Detalle de una noticia. La noticia llega desde el servidor; pack y soluciones relacionadas se cargan en cliente.
export default function NoticiaDetalle({ noticia, cuerpoHtml = '' }: Props) {
	const [packRelacionado, setPackRelacionado] = useState<ItemListPack | null>(null);
	const [solucionesRelacionadas, setSolucionesRelacionadas] = useState<SolucionRelacionada[]>([]);
	const [fotoAbierta, setFotoAbierta] = useState<ImagenGaleria | null>(null);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const noticiaData = noticia;

				const packsResponse = await fetch(`${API_ENDPOINTS.LISTPACKS}?ambito=all&sector=non-specified&maxItems=500`);

				const packsData: ItemListPack[] = packsResponse.ok ? await packsResponse.json() : [];

				const foundPack = packsData.find((pack) => pack.id_pack === noticiaData.id_pack) ?? null;
				setPackRelacionado(foundPack);

				let ambitoSoluciones = foundPack?.slug_ambito ?? 'all';
				if (foundPack?.slug) {
					const packDetailResponse = await fetch(`${API_ENDPOINTS.PACKS}/${foundPack.slug}`);
					if (packDetailResponse.ok) {
						const packDetail = await packDetailResponse.json();
						ambitoSoluciones = packDetail?.slug_ambito ?? ambitoSoluciones;
					}
				}

				const [solucionesAmbitoResponse, solucionesAllResponse] = await Promise.all([
					fetch(
						ambitoSoluciones === 'all'
							? `${API_ENDPOINTS.LISTSOLUCIONES}?ambito=all&sector=non-specified`
							: `${API_ENDPOINTS.LISTSOLUCIONES}?ambito=${ambitoSoluciones}&sector=non-specified`,
					),
					fetch(`${API_ENDPOINTS.LISTSOLUCIONES}?ambito=all&sector=non-specified`),
				]);

				const solucionesAmbitoData: any[] = solucionesAmbitoResponse.ok ? await solucionesAmbitoResponse.json() : [];
				const solucionesAllData: any[] = solucionesAllResponse.ok ? await solucionesAllResponse.json() : [];

				const idsSoluciones = Array.isArray(noticiaData.id_soluciones)
					? noticiaData.id_soluciones
					: [];

				const solucionesFiltradas = idsSoluciones
					.map((idSolucion) => {
						const fromAmbito = solucionesAmbitoData.find((solucion) => solucion.id_solucion === idSolucion);
						const fromAll = solucionesAllData.find((solucion) => solucion.id_solucion === idSolucion);
						const solucion = fromAmbito ?? fromAll;

						if (!solucion) {
							return null;
						}

						const slugAmbitoForHref = solucion.slug_ambito ?? (ambitoSoluciones !== 'all' ? ambitoSoluciones : 'all');

						return {
							...solucion,
							uriIcon: solucion.uriIcon ?? solucion.icon ?? 'fas fa-circle-question',
							href: solucion.slug ? `/soluciones/${slugAmbitoForHref}/${solucion.slug}` : null,
						};
					})
					.filter(Boolean) as SolucionRelacionada[];

				setSolucionesRelacionadas(solucionesFiltradas);
			} catch (err) {
				// Si fallan los relacionados, la noticia se sigue mostrando sin ellos.
				console.error(err);
			}
		};

		fetchData();
	}, [noticia]);

	const paragraphs = useMemo(() => formatContentParagraphs(noticia?.content), [noticia?.content]);
	const categorias = useMemo(() => parseCategorias(noticia?.categoria ?? null), [noticia?.categoria]);
	const videoId = noticia.tipo === 'video' ? youtubeId(noticia.video_url) : null;
	const galeria = Array.isArray(noticia.galeria) ? noticia.galeria.filter((foto) => foto?.src) : [];

	// Esc cierra la foto ampliada de la galería.
	useEffect(() => {
		if (!fotoAbierta) return;
		const cerrarConEsc = (e: KeyboardEvent) => {
			if (e.key === 'Escape') setFotoAbierta(null);
		};
		window.addEventListener('keydown', cerrarConEsc);
		return () => window.removeEventListener('keydown', cerrarConEsc);
	}, [fotoAbierta]);
	const puntosClave = Array.isArray(noticia.puntos_clave) ? noticia.puntos_clave.filter(Boolean) : [];
	const evento = noticia.evento && (noticia.evento.fecha || noticia.evento.lugar || noticia.evento.organizador) ? noticia.evento : null;
	return (
		<>
			<section className="bg-white border-y border-[#d6dae4]">
				<nav
					aria-label="Migas de pan"
					className="w-[80%] mx-auto px-4 sm:px-6 lg:px-8 py-2 text-[12px] text-[#24335f] mt-2 mb-2"
				>
					<Link href="/" className="font-extrabold hover:underline">
						Inicio
					</Link>
					<span className="mx-1 text-[#6e7692]">&gt;</span>
					<Link href="/actualidad" className="font-extrabold hover:underline">
						Actualidad
					</Link>
					<span className="mx-1 text-[#6e7692]">&gt;</span>
					<span className="text-[#24335f]">{noticia.title}</span>
				</nav>
			</section>

			<main className="relative w-full py-10 md:py-12">
				<div className="absolute inset-x-0 top-0 h-[360px] bg-[#e9eaee]" />

				<section className="relative md:max-w-[80%] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
					<article className="lg:col-span-7">
						<h1 className="text-[35px] leading-[1.05] font-black text-[#0B1D4D] md:w-[85%]">
							{noticia.title}
						</h1>

						<div className="mt-5 flex flex-wrap items-center gap-5 text-sm font-bold text-[#0B1D4D]">
							{noticia.tipo && noticia.tipo !== 'noticia' && (
								<span className="text-[11px] font-black uppercase tracking-[.08em] bg-white border border-[#d6dae4] rounded-full px-[10px] py-[3px]">
									{etiquetaTipo[noticia.tipo]}
								</span>
							)}
							{categorias.filter((categoria) => categoria !== 'Destacado').map((categoria) => (
								<Link key={categoria} href={`/actualidad?tema=${encodeURIComponent(categoria)}`} className="underline underline-offset-2">
									{categoria}
								</Link>
							))}
						</div>

						{noticia.entradilla && (
							<p className="mt-6 text-[19px] leading-[1.4] font-semibold text-[#0B1D4D] md:w-[85%]">{noticia.entradilla}</p>
						)}

						{videoId ? (
							<div className="mt-8 w-full md:w-[85%] aspect-video">
								<ConsentEmbed provider="YouTube" className="w-full h-full">
									<iframe
										className="w-full h-full"
										src={`https://www.youtube-nocookie.com/embed/${videoId}`}
										title={noticia.title}
										allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
										allowFullScreen
									/>
								</ConsentEmbed>
							</div>
						) : (
							<figure className="mt-8 w-full md:w-[85%]">
								<img
									src={imageSrc(noticia.imagen)}
									alt={noticia.pie_foto || noticia.title}
									className="w-full aspect-video object-cover"
								/>
								{noticia.pie_foto && (
									<figcaption className="mt-2 text-[13px] leading-[1.35] text-[#5d6584]">{noticia.pie_foto}</figcaption>
								)}
							</figure>
						)}

						<p className="mt-8 text-[15px] text-[#0B1D4D] ">{formatFecha(noticia.fecha)}</p>

						{puntosClave.length > 0 && (
							<div className="mt-6 bg-[#e4f6fc] rounded-xl px-[22px] py-[18px] text-[15px] text-[#0B1D4D] md:w-[85%]">
								<h2 className="text-[16px] font-black mb-2">Lo que debes saber</h2>
								<ul className="list-disc pl-[18px] space-y-1">
									{puntosClave.map((punto) => <li key={punto}>{punto}</li>)}
								</ul>
							</div>
						)}

						{cuerpoHtml ? (
							<div
								className="mt-4 text-[15px] leading-[1.5] text-[#0B1D4D] md:w-[85%] [&_p]:mb-[22px] [&_h2]:text-[22px] [&_h2]:font-black [&_h2]:mt-[34px] [&_h2]:mb-3 [&_h3]:text-[18px] [&_h3]:font-extrabold [&_h3]:mt-6 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-[22px] [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-[22px] [&_a]:font-bold [&_a]:underline"
								dangerouslySetInnerHTML={{ __html: cuerpoHtml }}
							/>
						) : (
							<div className="mt-4 space-y-6 text-[15px] leading-[1.4] text-[#0B1D4D] md:w-[85%]">
								{paragraphs.length > 0 ? (
									paragraphs.map((paragraph, index) => <p key={`${noticia.id_noticia}-${index}`}>{paragraph}</p>)
								) : (
									<p>Sin contenido disponible para esta noticia.</p>
								)}
							</div>
						)}

						{noticia.cita && (
							<blockquote className="my-7 border-l-4 border-[#00aae0] pl-[18px] py-[6px] text-[19px] font-extrabold leading-[1.35] text-[#0B1D4D] md:w-[85%]">
								«{noticia.cita}»
								{noticia.cita_autor && <footer className="mt-2 text-[14px] font-semibold text-[#5d6584]">{noticia.cita_autor}</footer>}
							</blockquote>
						)}

						{noticia.url_original && (
							<a
								href={noticia.url_original}
								target="_blank"
								rel="noopener noreferrer"
								className="mt-6 inline-flex items-center gap-[10px] border border-[#010D3D] rounded-[10px] px-4 py-3 font-extrabold text-[#0B1D4D]"
							>
								Ver la publicación original <span className="font-semibold text-[#5d6584]">↗</span>
							</a>
						)}

						{galeria.length > 0 && (
							<div className="mt-10 md:w-[85%]">
								<h2 className="text-[22px] font-black text-[#0B1D4D] mb-3">Más fotos</h2>
								<div className="grid grid-cols-2 md:grid-cols-3 gap-2">
									{galeria.map((foto) => (
										<button
											key={foto.src}
											type="button"
											onClick={() => setFotoAbierta(foto)}
											aria-label={foto.alt ? `Ampliar foto: ${foto.alt}` : 'Ampliar foto'}
											className="group block overflow-hidden rounded-[10px] cursor-zoom-in transition-shadow duration-150 hover:shadow-[0_4px_16px_rgba(1,13,61,.25)]"
										>
											<img src={imageSrc(foto.src)} alt={foto.alt ?? ''} className="w-full aspect-[4/3] object-cover transition-transform duration-150 group-hover:scale-105" />
										</button>
									))}
								</div>
							</div>
						)}

						{fotoAbierta && (
							<div
								role="dialog"
								aria-modal="true"
								aria-label="Foto ampliada"
								onClick={() => setFotoAbierta(null)}
								className="fixed inset-0 z-[100] grid place-items-center bg-[rgba(1,13,61,.85)] p-4 cursor-zoom-out"
							>
								<img src={imageSrc(fotoAbierta.src)} alt={fotoAbierta.alt ?? ''} className="h-[88vh] w-[92vw] max-w-[1200px] object-contain" />
							</div>
						)}
					</article>

					<aside className="lg:col-span-5">
						{evento && (
							<div className="bg-white border border-[#d6dae4] rounded-xl px-5 py-[18px] mt-10">
								<h2 className="text-[16px] font-black text-[#0B1D4D] mb-3">Ficha del evento</h2>
								<dl className="grid grid-cols-[auto_1fr] gap-x-[14px] gap-y-2 text-[14px]">
									{evento.organizador && (
										<>
											<dt className="font-extrabold text-[#5d6584]">Organiza</dt>
											<dd className="font-bold text-[#0B1D4D]">{evento.organizador}</dd>
										</>
									)}
									{evento.fecha && (
										<>
											<dt className="font-extrabold text-[#5d6584]">Fecha</dt>
											<dd className="font-bold text-[#0B1D4D]">{evento.fecha}</dd>
										</>
									)}
									{evento.lugar && (
										<>
											<dt className="font-extrabold text-[#5d6584]">Lugar</dt>
											<dd className="font-bold text-[#0B1D4D]">{evento.lugar}</dd>
										</>
									)}
								</dl>
							</div>
						)}
						{(packRelacionado || solucionesRelacionadas.length > 0) && (
						<div className="bg-[#F8F8FA] rounded-xl p-5 mt-10">
							<h2 className="text-[25px] font-extrabold text-[#0B1D4D] mb-4">Productos relacionados</h2>

							{packRelacionado ? (
								<Link href={`/soluciones/${packRelacionado.slug_ambito ?? 'all'}/packs/${packRelacionado.slug}`}>
									<div className="py-2 px-3 bg-[#e4f6fc] shadow rounded-lg mb-3 cursor-pointer h-[200px] px-7">
										<div className="grid grid-cols-12">
											<div className="col-span-8 mt-7">
												<h3 className="font-bold text-[16px] overflow-hidden text-ellipsis text-[#0B1D4D]">{packRelacionado.description}</h3>
												<p className="text-[#0B1D4D] text-[15px] mt-7 overflow-hidden text-ellipsis">
													{packRelacionado.shortDescription}
												</p>
											</div>
											<div className="col-span-4 flex justify-end">
												<div className="relative w-[135px] flex items-center justify-center max-h-[135px]">
													<img src="/aura@2x.png" alt="Fondo" className="absolute w-full h-full object-cover" />
													<img
														src={rutaImagen(packRelacionado.uriIcon)}
														alt={packRelacionado.description}
														className="object-contain relative z-10"
													/>
												</div>
											</div>
										</div>
										<div className="mt-3 h-[2px] bg-[#d7e1e9]" />
										<div className="mt-4 grid grid-cols-2">
											<div className="col-span-1">
												{packRelacionado.consultoriaTitle && (
													<span className="ml-2 text-gray-500 text-sm">
														<FontAwesomeIcon icon={faUserTie} className="mr-2 text-[20px] text-[#010D3D] opacity-100" />
														Incluye consultoría
													</span>
												)}
											</div>
											<div className="col-span-1 flex justify-end pr-4">
												<p className="text-[15px] underline font-extrabold text-[#00aae0]">Saber más</p>
											</div>
										</div>
									</div>
								</Link>
							) : null}

							<div className="space-y-2 mt-10">
								{solucionesRelacionadas.map((sol, index) => (
									sol.href ? (
										<Link key={sol.id_solucion} href={sol.href} className="block">
											<div className="py-2 px-3 bg-white shadow rounded-lg flex items-center hover:bg-[#f7fbff] transition-colors">
												<FontAwesomeIcon icon={iconForSolution(index)} className="w-5 h-5 text-[#010D3D] mr-3" />
												<p className="font-bold text-[#0B1D4D] text-[15px] leading-tight">{sol.description}</p>
											</div>
										</Link>
									) : (
										<div key={sol.id_solucion} className="py-2 px-3 bg-white shadow rounded-lg flex items-center">
											<FontAwesomeIcon icon={iconForSolution(index)} className="w-5 h-5 text-[#010D3D] mr-3" />
											<p className="font-bold text-[#0B1D4D] text-[15px] leading-tight">{sol.description}</p>
										</div>
									)
								))}
							</div>
						</div>
						)}
					</aside>


				</section>
				<section className="md:w-[80%] mx-auto px-6 mt-40">
					<h2 className="text-xl font-extrabold text-[#0B1D4D]">Otras noticias relacionadas</h2>

					<div className="mt-8">
						<ActualidadGridSection onlyLatest={false} excluirId={noticia.id_noticia} />
					</div>
				</section>
			</main>
		</>
	);
}