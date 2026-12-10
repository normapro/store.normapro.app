"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import Link from "next/link";
import { ItemListPack } from "@/types/pack";
import API_ENDPOINTS from "@/config/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLaptop, faPlusLarge, faUserTie } from "@fortawesome/pro-duotone-svg-icons";
import { rutaImagen } from "@/libs/imagenes";

const PACKS_VISIBLES = 9;

const MainPacksSection = () => {
    const [packs, setPacks] = useState<ItemListPack[]>([]);
    const [selectedCategoria, setSelectedCategoria] = useState<string>("Todos");
    const [verTodos, setVerTodos] = useState(false);
    // Cada vez que las pestañas aparecen en pantalla, la siguiente a la elegida parpadea dos veces en gris, como pista de que se puede filtrar.
    // Deja de hacerlo en cuanto se elige una pestaña.
    const [pestanasRef, pestanasEnPantalla] = useInView({ threshold: 0.8 });
    const [pestanaElegida, setPestanaElegida] = useState(false);
    const pista = pestanasEnPantalla && !pestanaElegida;

    useEffect(() => {
        const fetchPacks = async () => {
            const response = await fetch(`${API_ENDPOINTS.PACKSCATEGORIA}`);
            const data = await response.json();
            setPacks(data);
        };
        fetchPacks();
    }, []);

    // Extraer categorías únicas
    const categorias = ["Todos", ...Array.from(new Set(packs.map((p) => p.categoria).filter((c): c is string => Boolean(c))))];

    // Filtrar packs según categoría seleccionada
    const packsFiltrados =
        selectedCategoria === "Todos"
            ? packs
            : packs.filter((p) => p.categoria === selectedCategoria);

    const packsMostrados = verTodos ? packsFiltrados : packsFiltrados.slice(0, PACKS_VISIBLES);
    const siguienteCategoria = categorias[categorias.indexOf(selectedCategoria) + 1];

    return (
        <section
            id="soluciones"
            className="max-w-7xl mx-auto px-6 py-12 scroll-mt-20"
        >
            <h2 className="text-center text-[32px] font-black text-[#010D3D] mb-4">Soluciones NormaPro para tu empresa</h2>
            <p className="text-center text-[#010D3D] max-w-3xl mx-auto mb-6">
                Descubre nuestras soluciones para controlar el cumplimiento normativo, automatizar procesos y mejorar la eficiencia de tu organización.
            </p>

            <div className="flex justify-center mb-10">
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 bg-[#f3f3f7] px-6 py-3 rounded-xl text-[#010D3D] font-bold items-center">
                    <span className="flex items-center gap-2 text-[20px]">
                        <FontAwesomeIcon icon={faLaptop} className="text-[26px]" />
                        Tecnología NormaPro
                    </span>
                    <span className="text-xl"><FontAwesomeIcon icon={faPlusLarge} /></span>
                    <span className="flex items-center gap-2 text-[20px]">
                        <FontAwesomeIcon icon={faUserTie} className="text-[26px]" />
                        Consultores expertos
                    </span>
                </div>
            </div>

            {/* Tabs de categorías */}
            <div ref={pestanasRef} className="flex flex-nowrap overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:overflow-visible gap-2 mb-8 border-t border-gray-200 pt-6">
                {categorias.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => {
                            setSelectedCategoria(cat);
                            setVerTodos(false);
                            setPestanaElegida(true);
                        }}
                        className={`relative shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition ${selectedCategoria === cat
                            ? "bg-[#010D3D] text-white"
                            : "text-[#010D3D] hover:bg-[#f3f3f7]"
                            }`}
                    >
                        {/* Pista: capa gris que aparece y desaparece dos veces detrás del texto, sin tocar el fondo de la pestaña */}
                        {pista && cat === siguienteCategoria && (
                            <motion.span
                                aria-hidden
                                className="absolute inset-0 rounded-full bg-[#e6e6ee]"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: [0, 1, 0, 1, 0] }}
                                transition={{ duration: 2.4, delay: 0.6, ease: "easeInOut" }}
                            />
                        )}
                        <span className="relative">{cat}</span>
                    </button>
                ))}
            </div>

            {/* Grid de packs filtrados */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {packsMostrados.map((pack, i) => (
                    <motion.div
                        key={`${selectedCategoria}-${pack.id_pack}`}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: i * 0.04, ease: "easeOut" }}
                    >
                    <Link
                        href={`/soluciones/${pack.slug_ambito}/packs/${pack.slug}`}
                        className="group h-full bg-[#EAF8FE] p-6 rounded-xl text-[#010D3D] shadow-sm flex items-center justify-between gap-4 transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00aae0]"
                    >
                        {/* Texto izquierda */}
                        <div className="flex flex-col gap-3">
                            <h3 className="text-[16px] font-bold text-[#010D3D]">{pack.description}</h3>
                            <span className="underline font-bold text-[#00aae0] text-sm group-hover:text-blue-600 transition">
                                Saber más
                            </span>
                        </div>

                        {/* Imagen derecha: todas en el mismo hueco; se mueve solo al pasar el ratón por la tarjeta */}
                        <div className="relative h-[127px] w-[160px] shrink-0">
                            <Image
                                src={pack.uriIcon ? rutaImagen(pack.uriIcon, "main") : "/main/default-icon.png"}
                                alt=""
                                fill
                                sizes="160px"
                                className="object-contain transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:-rotate-2 group-hover:scale-110"
                            />
                        </div>
                    </Link>
                    </motion.div>
                ))}
            </div>

            {packsFiltrados.length > PACKS_VISIBLES && !verTodos && (
                <div className="flex justify-center mt-8">
                    <button type="button" onClick={() => setVerTodos(true)} className="text-[#010D3D] border border-[#010D3D] font-bold py-2 px-4 rounded-xl">
                        Ver todos
                    </button>
                </div>
            )}

            <div className="flex justify-center mt-8">
                <Link href="/soluciones/all" className="text-l font-bold text-[#010d3d] underline underline-offset-4">
                    Ver todas las soluciones
                </Link>
            </div>
        </section>
    );
};

export default MainPacksSection;