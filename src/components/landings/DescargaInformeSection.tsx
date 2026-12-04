'use client'

import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFileDownload } from '@fortawesome/pro-duotone-svg-icons';
import DescargaInformeModal from './DescargaInformeModal';

type Props = {
    title: string;
    claim: string;
    buttonText: string;
    /** Enlace al informe (lo pone el equipo en el editor). Con enlace https, la API lo manda por correo. */
    informeUrl?: string;
    informeTitulo?: string;
}

/** Igual que en la API: solo un enlace https completo cuenta como informe que se puede enviar. */
const esEnlaceHttps = (valor?: string): boolean => {
    const limpio = valor?.trim() ?? '';
    if (!limpio || /\s/.test(limpio)) return false;
    try {
        const url = new URL(limpio);
        return url.protocol === 'https:' && url.hostname.includes('.');
    } catch {
        return false;
    }
};

const DescargaInformeSection = ({ title, claim, buttonText, informeUrl, informeTitulo }: Props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <section className="w-full bg-[#f1f1f7] py-24 px-6 flex flex-col items-center justify-center text-center text-[#010d3d]">
                <div className="max-w-4xl mx-auto flex flex-col items-center">
                    <h2 className="text-3xl md:text-[40px] font-black leading-tight mb-8 max-w-2xl">
                        {title}
                    </h2>
                    <p className="text-lg md:text-xl font-extrabold mb-12 max-w-2xl">
                        {claim}
                    </p>

                    <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-3 bg-[#010d3d] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#04176f] transition-all shadow-lg"
                    >
                        <FontAwesomeIcon icon={faFileDownload} className="text-xl" />
                        {buttonText}
                    </button>
                </div>
            </section>

            <DescargaInformeModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                tituloInforme={informeTitulo?.trim() || undefined}
                entregaPorCorreo={esEnlaceHttps(informeUrl)}
            />
        </>
    );
};

export default DescargaInformeSection;