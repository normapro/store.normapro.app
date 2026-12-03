'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import API_ENDPOINTS from '@/config/api';
import { Informe } from '@/types/informe';

type InformeWithResolvedImage = Informe & {
  resolvedImagePath?: string | null;
};

type InformesGridSectionProps = {
  showOnlyLastThree?: boolean;
  isInstituto?: boolean;
  excluirId?: number;
};

function resolveInformeImagePath(imagePath?: string): string | null {
  if (!imagePath) return null;

  const cleanPath = imagePath
    .trim()
    .replace(/\\/g, "/")
    .replace(/^['\"]+|['\"]+$/g, "");

  if (!cleanPath) return null;
  if (cleanPath.startsWith('http://') || cleanPath.startsWith('https://')) return cleanPath;
  if (cleanPath.startsWith('/')) return cleanPath;
  if (cleanPath.startsWith('informes/')) return `/${cleanPath}`;

  return `/informes/${cleanPath}`;
}

export default function InformesGridSection({ showOnlyLastThree = false, isInstituto = false, excluirId }: InformesGridSectionProps) {
  const [todosInformes, setTodosInformes] = useState<InformeWithResolvedImage[]>([]);

  useEffect(() => {
    const fetchInformes = async () => {
      try {
        const response = await fetch(API_ENDPOINTS.INFORMES);
        if (!response.ok) {
          setTodosInformes([]);
          return;
        }

        const data = await response.json();
        const parsed: Informe[] = Array.isArray(data) ? data : [];

        const normalizedInformes = parsed.map((informe) => ({
          ...informe,
          resolvedImagePath: resolveInformeImagePath(informe.imgPortada || informe.img_portada),
        }));

        setTodosInformes(normalizedInformes);
      } catch {
        setTodosInformes([]);
      }
    };

    fetchInformes();
  }, []);

  const informesVisibles = todosInformes.filter((informe) => excluirId === undefined || informe.id !== excluirId);
  const informes = showOnlyLastThree ? informesVisibles.slice(0, 3) : informesVisibles;

  return (
    <div className="pt-10">
      {informes.length === 0 ? (
        <p className="text-lg text-[#6e7692]">Aún no hay informes disponibles.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
          {informes.map((informe, index) => {
            const categoria = informe.categoria?.trim() || "SIN CATEGORIA";
            const titulo = informe.titulo?.trim() || "Informe sin título";
            const imagePath = informe.resolvedImagePath;
            const informeId = typeof informe.id === "number" ? informe.id : null;
            const informeSlug = informe.slug?.trim() || null;
            const informePath = informeSlug || informeId;
            const key = informe.id ?? `informe-${index}`;

            return (
              <article key={key} className="flex flex-col">
                <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#d7deea]">
                  {imagePath ? (
                    <Image
                      src={imagePath}
                      alt={titulo}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="h-full w-full grid place-items-center text-[#6e7692] font-semibold px-4 text-center">
                      Imagen de portada pendiente
                    </div>
                  )}
                </div>

                <p className="mt-5 text-base font-bold uppercase text-[#77809d] leading-tight">
                  {categoria}
                </p>

                {informePath ? (
                  isInstituto ? (
                    <h3 className="mt-3 min-h-[7.25rem]">
                    <Link
                      href={`https://www.normapro.es/informes/${informePath}?ref=instituto`}
                      target="_blank" rel="noopener noreferrer"
                      className="text-base font-bold text-[#010d3d] leading-tight hover:underline underline-offset-4"
                    >
                      {titulo}
                    </Link>
                    </h3>
                  ) : (
                    <h3 className="mt-3 min-h-[7.25rem]">
                    <Link
                      href={`/informes/${informePath}`}
                      className="text-base font-bold text-[#010d3d] leading-tight hover:underline underline-offset-4"
                    >
                      {titulo}
                    </Link>
                    </h3>
                  )
                ) : (
                  <h3 className="mt-3 text-base font-bold text-[#010d3d] leading-tight min-h-[7.25rem]">
                    {titulo}
                  </h3>
                )}

                {informePath && !showOnlyLastThree ? (
                  <Link
                    href={`/informes/${informePath}`}
                    className="text-left text-[#071a4c] font-extrabold text-[20px] underline underline-offset-4 mt-3"
                  >
                    Más información
                  </Link>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
