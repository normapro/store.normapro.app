// Un cliente solo lleva enlace si tiene una web real. La API devuelve `url: ''`
// para los clientes sin web (y datos antiguos aún traen http://localhost:3000).
export const clienteTieneWeb = (url?: string | null): boolean => {
  const limpia = url?.trim();
  if (!limpia) return false;
  return !/^(https?:\/\/)?(localhost|127\.0\.0\.1|\[::1\])(:\d+)?(\/|$)/i.test(limpia);
};
