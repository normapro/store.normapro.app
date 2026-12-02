import NotFoundContent from "@/components/NotFoundContent";

export default function NotFound() {
  return (
    <NotFoundContent
      links={[
        { href: "/", label: "Inicio" },
        { href: "/soluciones", label: "Soluciones" },
        { href: "/actualidad", label: "Actualidad" },
      ]}
    />
  );
}
