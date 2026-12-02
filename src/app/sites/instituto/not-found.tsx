import NotFoundContent from "@/components/NotFoundContent";

export default function NotFound() {
  return (
    <NotFoundContent
      links={[
        { href: "/", label: "Inicio" },
        { href: "/que-hacemos", label: "¿Qué hacemos?" },
        { href: "/contacto", label: "Contacto" },
      ]}
    />
  );
}
