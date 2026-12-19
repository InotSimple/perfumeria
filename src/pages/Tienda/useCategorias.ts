import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "react-router"
import { fetchCategorias } from "../../services/categorias.service"

export const useCategorias = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['categorias'],
    queryFn: ({ signal }) => fetchCategorias(signal)
  })

  const [params, setParams] = useSearchParams()

  const categorias = Array.isArray(data) ? data : []
  const hasCategorias = categorias.length > 0

  const idEnUrl = Number(params.get("categoria"))
  const seleccionada = categorias.find(c => c.idcategoria === idEnUrl) ?? categorias[0]

  const seleccionarCategoria = (idcategoria: number) => {
    setParams({ categoria: String(idcategoria) })
  }

  return {
    categorias,
    cargando: isLoading,
    error: error ? error.message : null,
    hasCategorias,
    refetch,
    seleccionarCategoria,
    seleccionada
  }
}
