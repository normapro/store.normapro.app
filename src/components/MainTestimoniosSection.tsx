'use client';

import { useEffect, useState } from "react";
import Masonry from "react-masonry-css";
import API_ENDPOINTS from "@/config/api";
import { TestimonioConCliente } from "@/types/testimonio";
import TestimonioCard from "./TestimonioCard";

type MainTestimoniosSectionProps = {
  soloOpiniones?: boolean;
  titulo?: string; // Título del bloque; por defecto el de la home
};

const MainTestimoniosSection = ({ soloOpiniones = false, titulo = "Opiniones de nuestros clientes" }: MainTestimoniosSectionProps) => {
  const [testimonios, setTestimonios] = useState<TestimonioConCliente[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [verTodos, setVerTodos] = useState(false);

  useEffect(() => {
    const fetchTestimonios = async () => {
      try {
        const response = await fetch(`${API_ENDPOINTS.TESTIMONIOS}`);
        if (!response.ok) throw new Error("Error al obtener testimonios");
        const data = await response.json();
        setTestimonios(data);
      } catch (err) {
        setError("No se pudieron cargar los testimonios.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTestimonios();
  }, []);

  const hasTestimonios = Array.isArray(testimonios) && testimonios.length > 0;
  const testimoniosMostrados = soloOpiniones ? testimonios.slice(0, 3) : testimonios;

  const breakpointColumnsObj = {
    default: 3,
    1024: 2,
    640: 1,
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h2
        className={`text-[#010D3D] mb-12 font-extrabold ${
          soloOpiniones ? "text-2xl text-left" : "text-3xl text-center"
        }`}
      >
        {titulo}
      </h2>

      {isLoading ? (
        <p className="text-center text-gray-500">Cargando testimonios...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : hasTestimonios ? (
        <Masonry
          breakpointCols={breakpointColumnsObj}
          className="flex w-auto -ml-6"
          columnClassName="pl-6 space-y-6"
        >
          {testimoniosMostrados.map((testimonio, index) => (
            // En móvil solo se ven las 3 primeras hasta pulsar «Ver más»
            <div key={testimonio.id_testimonio} className={index >= 3 && !verTodos ? "hidden md:block" : undefined}>
              <TestimonioCard {...testimonio} />
            </div>
          ))}
        </Masonry>
      ) : (
        <p className="text-center text-gray-400">Aún no hay testimonios disponibles.</p>
      )}
      {testimoniosMostrados.length > 3 && !verTodos && (
        <div className="flex justify-center mt-8 md:hidden">
          <button type="button" onClick={() => setVerTodos(true)} className="text-[#010D3D] border border-[#010D3D] font-bold py-2 px-4 rounded-xl">
            Ver más
          </button>
        </div>
      )}
      {!soloOpiniones && (
        <div className="flex justify-center mt-8">
          <a href="/historias" className="text-white bg-[#010D3D] hover:bg-[#0B1F6D] font-bold py-2 px-4 rounded-xl">
            Lee las historias de nuestros clientes
          </a>
        </div>
      )}
    </section>
  );
};

export default MainTestimoniosSection;
