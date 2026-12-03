'use client'

import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilePdf } from '@fortawesome/pro-regular-svg-icons';
import DescargaInformeModal from './DescargaInformeModal';

type Props = {
    textoDescarga: string;
    tituloInforme?: string;
    imagenInforme?: string | null;
};

const InformeDescargaCtaSection = ({ textoDescarga, tituloInforme, imagenInforme }: Props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <section className="w-full bg-[#eff0f4] py-16 md:py-20 px-4 sm:px-6 lg:px-8 mt-20 ">
                <div className="max-w-4xl mx-auto text-center text-[#010d3d] mt-15 mb-15">
                    <h2 className="text-[34px] md:text-[46px] font-extrabold leading-tight mb-6">
                        Descarga el informe completo
                    </h2>

                    <p className="mx-auto max-w-3xl text-[18px] md:text-[22px] font-semibold leading-relaxed mb-10">
                        {textoDescarga}
                    </p>

                    {/* El correo se pide una sola vez, dentro de la ventana */}
                    <div className="flex justify-center">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(true)}
                            className="h-12 rounded-xl bg-[#010d3d] px-8 text-white text-[16px] font-bold hover:bg-[#04176f] transition-colors"
                        >
                            <FontAwesomeIcon icon={ faFilePdf } className="mr-2"/>
                            Descarga el informe
                        </button>
                    </div>
                </div>
            </section>

            <DescargaInformeModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                tituloInforme={tituloInforme}
                imagenInforme={imagenInforme}
            />
        </>
    );
};

export default InformeDescargaCtaSection;
