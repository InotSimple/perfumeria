import { CONFIG } from "../config"
import type { Oficina, RespuestaOficinas } from "../types/Oficina"

const API_URL = CONFIG.API_URL + CONFIG.ENDPOINTS.OFICINAS

export const fetchOficinas = async (signal?: AbortSignal): Promise<Oficina[]> => {
    const response = await fetch(API_URL, { signal })
    const jsonData: RespuestaOficinas = await response.json()
    if (!response.ok) {
        throw new Error(`Error al obtener oficinas: ${response.status} ${response.statusText}`)
    }
    return jsonData.data
}
