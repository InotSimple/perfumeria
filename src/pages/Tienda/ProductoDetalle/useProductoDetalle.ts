import { useQuery } from "@tanstack/react-query"
import { fetchProductoDetalle } from "../../../services/productos.service"

export const useProductoDetalle = (idproducto: number) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['productos', 'detalle', idproducto],
    queryFn: ({ signal }) => fetchProductoDetalle(idproducto, signal)
  })

  const productos = Array.isArray(data) ? data : []
  const hasProductos = Array.isArray(data) && data.length > 0

  return {
    productos,
    cargando: isLoading,
    error: error ? error.message : null,
    hasProductos,
    refetch
  }
}
