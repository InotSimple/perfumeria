import { useQuery } from "@tanstack/react-query"
import { fetchOficinas } from "../../services/oficinas.service"

export const useOficinas = () => useQuery({
  queryKey: ['oficinas'],
  queryFn: ({ signal }) => fetchOficinas(signal)
})
