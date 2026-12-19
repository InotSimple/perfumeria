import { CONFIG } from "../config"
import type { Empleado, RespuestaEmpleados } from "../types/Empleado"

const API_URL = CONFIG.API_URL + CONFIG.ENDPOINTS.EMPLEADOS

export const fetchEmpleados = async (signal?: AbortSignal): Promise<Empleado[]> => {
    const response = await fetch(API_URL, { signal })
    const jsonData: RespuestaEmpleados = await response.json()
    if (!response.ok) {
        throw new Error(`Error al obtener empleados: ${response.status} ${response.statusText}`)
    }
    return jsonData.data
}
