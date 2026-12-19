import { useQuery } from "@tanstack/react-query"
import { fetchProveedores } from "../../services/proveedores.service"

export const useProveedores = (filasPagina: number, numeroPagina: number) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['proveedores', filasPagina, numeroPagina],
    queryFn: ({ signal }) => fetchProveedores(filasPagina, numeroPagina, signal)
  })

  const proveedores = Array.isArray(data) ? data : []
  const hasProveedores = Array.isArray(data) && data.length > 0

  return {
    proveedores,
    cargando: isLoading,
    error: error ? error.message : null,
    hasProveedores,
    refetch
  }
}
