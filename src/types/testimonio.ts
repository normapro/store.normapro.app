import { Cliente } from "./cliente";

export interface Testimonio {
    id_testimonio: number;
    id_cliente: number | null;
    description: string | null;
    persona: string | null;
    cargo: string | null;
    foto?: string | null; // dirección subida desde el editor; si no hay, se usa /testimonios/<cliente>.png
    miniImg?: string | null; // ruta pública, e.g. /testimonios/foto1.jpg

  }
  

  export interface TestimonioConCliente extends Testimonio {
    cliente: Cliente;
  }