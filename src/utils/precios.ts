import { CONFIG } from "../config"
import type { Producto } from "../types/Producto"

export const tieneDescuento = (producto: Producto) =>
  producto.preciorebajado > 0 && producto.preciorebajado < producto.precio

export const precioFinal = (producto: Producto) =>
  tieneDescuento(producto) ? producto.preciorebajado : producto.precio

export const formatoPrecio = (valor: number) => `S/ ${valor.toFixed(2)}`

export const urlImagen = (ruta?: string | null) =>
  `${CONFIG.API_URL}/${ruta || "imagenes/nofoto.jpg"}`
