'use client';

import { useEffect, useState } from "react";
import API_ENDPOINTS from "@/config/api";
import { TestimonioConCliente } from "@/types/testimonio";
import TestimonioCard from "./TestimonioCard";

const ORDEN_TESTIMONIOS = [5, 8, 3, 7, 9, 6, 4, 2, 1];

type MainTestimoniosSectionProps = {
  soloOpiniones?: boolean;
  titulo?: string; // Título del bloque; por defecto el de la home
};

const MainTestimoniosSection = ({ soloOpiniones = false, titulo = "Opiniones de nuestros clientes" }: MainTestimoniosSectionProps) => {
  const [testimonios, setTestimonios] = useState<TestimonioConCliente[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
  // La API los manda en orden aleatorio; se colocan siempre igual (Procavi, Axion, Pascual, CASI, ASA, Somajasa, Bosch, EMACSA, Acciona).
  // Los que no estén en la lista van detrás, por id.
  const posicion = (id: number) => {
    const i = ORDEN_TESTIMONIOS.indexOf(id);
    return i === -1 ? ORDEN_TESTIMONIOS.length + id : i;
  };
  const ordenados = hasTestimonios ? [...testimonios].sort((a, b) => posicion(a.id_testimonio) - posicion(b.id_testimonio)) : [];
  const testimoniosMostrados = soloOpiniones ? ordenados.slice(0, 3) : ordenados;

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
        // Rejilla de tarjetas de la misma altura por fila (antes, columnas en cascada de alturas distintas).
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimoniosMostrados.map((testimonio) => (
            <TestimonioCard key={testimonio.id_testimonio} {...testimonio} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-400">Aún no hay testimonios disponibles.</p>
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
