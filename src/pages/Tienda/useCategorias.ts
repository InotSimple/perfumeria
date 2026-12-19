import { useQuery } from "@tanstack/react-query"
import { useState } from "react"
import { fetchCategorias } from "../../services/categorias.service"

export const useCategorias = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['categorias'],
    queryFn: ({ signal }) => fetchCategorias(signal)
  })

  const [idcategoriaSeleccionada, setIdcategoriaSeleccionada] = useState(1)
  const [nombreCategoriaSeleccionada, setNombreCategoriaSeleccionada] = useState("")
  const [totalCategoriaSeleccionada, setTotalCategoriaSeleccionada] = useState(0)

  const categorias = Array.isArray(data) ? data : []
  const hasCategorias = Array.isArray(data) && data.length > 0

  const seleccionarCategoria = (idcategoria: number, nombre: string, total: number) => {
    setIdcategoriaSeleccionada(idcategoria)
    setNombreCategoriaSeleccionada(nombre)
    setTotalCategoriaSeleccionada(total)
  }

  return {
    categorias,
    cargando: isLoading,
    error: error ? error.message : null,
    hasCategorias,
    refetch,
    seleccionarCategoria,
    idcategoriaSeleccionada,
    nombreCategoriaSeleccionada,
    totalCategoriaSeleccionada
  }
}
