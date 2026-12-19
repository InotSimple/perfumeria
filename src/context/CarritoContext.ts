import { createContext } from "react"
import type { ItemCarrito, NuevoItemCarrito } from "../types/Carrito"

export interface CarritoContextValue {
  items: ItemCarrito[]
  totalItems: number
  totalPrecio: number
  agregar: (item: NuevoItemCarrito, cantidad?: number) => void
  cambiarCantidad: (idproducto: number, cantidad: number) => void
  quitar: (idproducto: number) => void
  vaciar: () => void
}

export const CarritoContext = createContext<CarritoContextValue | null>(null)
