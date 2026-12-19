import { CONFIG } from "../config"
import type { Proveedor, RespuestaProveedores } from "../types/Proveedor"

const API_URL = CONFIG.API_URL + CONFIG.ENDPOINTS.PROVEEDORES

export const fetchProveedores = async (
    filasPagina: number,
    numeroPagina: number,
    signal?: AbortSignal
): Promise<Proveedor[]> => {
    const url = new URL(API_URL)
    url.searchParams.append("filasPagina", filasPagina.toString())
    url.searchParams.append("numeroPagina", numeroPagina.toString())

    const response = await fetch(url, { signal })
    const jsonData: RespuestaProveedores = await response.json()
    if (!response.ok) {
        throw new Error(`Error al obtener proveedores: ${response.status} ${response.statusText}`)
    }
    return jsonData.data
}
