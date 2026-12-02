'use client';

import React, { useEffect, useState } from "react";
import ImageLogoCliente from "@/components/shared/ImageLogoCliente";
import { clienteTieneWeb } from "@/utils/clienteUrl";
import { LogoType } from "@/libs/logovars";
import API_ENDPOINTS from "@/config/api";

type Cliente = {
  id_cliente: number;
  description: string;
  url: string;
  logo: string;
  logoType: LogoType;
};

type ClientCarouselProps = {
  scope: string;
  claim: string;
  theme?: string;
};

const getClientesFromPayload = (payload: unknown): Cliente[] => {
  if (Array.isArray(payload)) return payload as Cliente[];
  if (payload && typeof payload === "object") {
    const data = (payload as { data?: unknown; items?: unknown }).data;
    const items = (payload as { data?: unknown; items?: unknown }).items;
    if (Array.isArray(data)) return data as Cliente[];
    if (Array.isArray(items)) return items as Cliente[];
  }
  return [];
};

const ClientCarousel: React.FC<ClientCarouselProps> = ({ scope, claim, theme="light" }) => {
  const [clientes, setClientes] = useState<Cliente[]>([]);

  useEffect(() => {
    const loadClientes = async () => {
      try {
        const res = await fetch(`${API_ENDPOINTS.CLIENTES}?maxItems=100&scope=${scope}`);
        if (!res.ok) {
          console.warn(`Aviso al cargar clientes: HTTP ${res.status}`);
          setClientes([]);
          return;
        }
        const payload = await res.json();
        setClientes(getClientesFromPayload(payload));
      } catch (error) {
        console.warn("Aviso al cargar clientes:", error);
        setClientes([]);
      }
    };

    loadClientes();
  }, [scope]);

  const logos = Array(5).fill(clientes).flat();

  const isDark = theme === "dark";

  return (
    <section className={`w-full mx-auto py-12 text-center overflow-hidden ${isDark ? "bg-[#010D3D]" : "bg-white"}`}>
      {claim ? <h3 className={`${isDark ? "text-gray-300" : "text-gray-500"} mb-6 font-semibold text-lg`}>{claim}</h3> : <div className="mb-6" />}

      <div className="relative w-full overflow-hidden">
        <div className="flex w-[200%] animate-slide">
          {logos.map((cliente, idx) => {
            const logo = (
              <ImageLogoCliente
                logoName={cliente.logo}
                logoType={cliente.logoType}
                clienteName={cliente.description}
                theme = {theme}
              />
            );
            return clienteTieneWeb(cliente.url) ? (
            <a
              key={`${cliente.id_cliente}-${idx}`}
              href={cliente.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex justify-center items-center px-[40px]"
            >
              {logo}
            </a>
            ) : (
            <div
              key={`${cliente.id_cliente}-${idx}`}
              className="flex justify-center items-center px-[40px]"
            >
              {logo}
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ClientCarousel;
