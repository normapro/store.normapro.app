import Link from "next/link";
import HeaderSection from "@/components/HeaderSection";

type Props = {
    links: { href: string; label: string }[];
};

export default function NotFoundContent({ links }: Props) {
    return (
        <>
            <HeaderSection text="Página no encontrada" variant="light" />

            <section className="w-full py-16 px-6 flex flex-col items-center text-center max-w-4xl mx-auto">
                <h2 className="text-[#010D3D] text-2xl md:text-[35px] font-black leading-tight mb-6">
                    Página no encontrada
                </h2>
                <p className="text-[#7F859D] text-lg md:text-xl font-semibold leading-relaxed mb-10">
                    La página que buscas no existe o ha cambiado de dirección.
                </p>
                <nav aria-label="Enlaces útiles" className="flex flex-wrap justify-center gap-4">
                    {links.map(({ href, label }) => (
                        <Link
                            key={href}
                            href={href}
                            className="bg-[#010D3D] text-white font-bold rounded-xl px-6 py-2 hover:bg-[#010D3D]/90 transition-colors"
                        >
                            {label}
                        </Link>
                    ))}
                </nav>
            </section>
        </>
    );
}
