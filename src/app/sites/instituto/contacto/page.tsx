import type { Metadata } from "next";
import { pageMetadata } from "@/libs/seo";
import ContactoFormSection from "@/components/ContactoFormSection";
import HeaderSection from "@/components/HeaderSection";
import ConsentEmbed from "@/components/cookies/ConsentEmbed";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone } from "@fortawesome/pro-regular-svg-icons";

export const metadata: Metadata = pageMetadata({ title: "Contacto", path: "/contacto", site: "instituto" });

const oficinas = [
  {
    ciudad: "Jaén",
    direccion: "C/ Antonio de las Viñas nº 35",
    cp: "23009 Jaén"
  },
  {
    ciudad: "Sevilla",
    direccion: "C/ Regla León 17 – Bajo",
    cp: "41010 Sevilla"
  },
  {
    ciudad: "Murcia",
    direccion: "C/ Polo de Medina 21, 1°",
    cp: "30004 Murcia"
  }
];

export default function ContactoPage() {
    return (
        <>
            <HeaderSection text="Contacto" variant="dark" />

            <section className="w-full" style={{ background: "linear-gradient(to bottom, #010D3D 45%, white 45%)" }}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        <div className="w-full md:w-1/2">
                            <ContactoFormSection variant="instituto" />
                        </div>
                        <div className="w-full md:w-1/2 flex flex-col gap-8 md:gap-50 pt-4">
                            <p className="text-[#010D3D] md:!text-white font-black text-2xl leading-snug">
                                Envíanos tu mensaje a través de este formulario y te contestaremos lo antes posible
                            </p>
                            <div className="flex flex-col gap-4">
                                <p className="text-[#010D3D] text-base">También puedes contactarnos directamente en:</p>
                                <a href="mailto:info@institutodeinnovacion.es"
                                    className="flex items-center gap-3 text-[#010D3D] text-xl font-bold hover:opacity-70 transition">
                                    <FontAwesomeIcon icon={faEnvelope} />
                                    <span className="underline underline-offset-4">info@institutodeinnovacion.es</span>
                                </a>
                                <a href="tel:953190510"
                                    className="flex items-center gap-3 text-[#010D3D] text-xl font-bold hover:opacity-70 transition">
                                    <FontAwesomeIcon icon={faPhone} />
                                    <span>953 19 05 10</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {oficinas.map((oficina) => (
                        <div key={oficina.ciudad} className="flex flex-col gap-3">
                            <h3 className="text-[#010D3D] text-2xl font-black">{oficina.ciudad}</h3>
                            <div className="w-full h-52 rounded-xl overflow-hidden">
                                <ConsentEmbed provider="Google Maps" className="w-full h-full">
                                {/* El mapa busca la calle y el número (sin piso) para que salga la chincheta de la oficina */}
                                <iframe
                                    src={`https://www.google.com/maps?q=${encodeURIComponent(`${oficina.direccion.split(/[–,]/)[0].trim()}, ${oficina.cp}`)}&output=embed`}
                                    title={`Mapa de la oficina de ${oficina.ciudad}`}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                                </ConsentEmbed>
                            </div>
                            <div className="text-center">
                                <p className="text-[#010D3D] text-sm">{oficina.direccion}</p>
                                <p className="text-[#010D3D] text-sm">{oficina.cp}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
};