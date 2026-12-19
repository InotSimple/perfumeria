import { CONFIG } from "../config"
import type { Envio, RespuestaEnvios } from "../types/Envio"

const API_URL = CONFIG.API_URL + CONFIG.ENDPOINTS.ENVIOS

export const fetchEnvios = async (signal?: AbortSignal): Promise<Envio[]> => {
    const response = await fetch(API_URL, { signal })
    const jsonData: RespuestaEnvios = await response.json()
    if (!response.ok) {
        throw new Error(`Error al obtener envíos: ${response.status} ${response.statusText}`)
    }
    return jsonData.data
}
