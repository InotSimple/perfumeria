import { useEffect, useState, type ReactNode } from "react"
import { CarritoContext } from "./CarritoContext"
import type { ItemCarrito, NuevoItemCarrito } from "../types/Carrito"

const STORAGE_KEY = "carrito-farid"

const leerGuardado = (): ItemCarrito[] => {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY)
    const datos = guardado ? JSON.parse(guardado) : []
    return Array.isArray(datos) ? datos : []
  } catch {
    return []
  }
}

export const CarritoProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<ItemCarrito[]>(leerGuardado)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      return
    }
  }, [items])

  const agregar = (item: NuevoItemCarrito, cantidad = 1) => {
    setItems(actual => {
      const existe = actual.some(i => i.idproducto === item.idproducto)
      if (existe) {
        return actual.map(i =>
          i.idproducto === item.idproducto ? { ...i, cantidad: i.cantidad + cantidad } : i
        )
      }
      return [...actual, { ...item, cantidad }]
    })
  }

  const cambiarCantidad = (idproducto: number, cantidad: number) => {
    if (cantidad < 1) return
    setItems(actual => actual.map(i => i.idproducto === idproducto ? { ...i, cantidad } : i))
  }

  const quitar = (idproducto: number) => {
    setItems(actual => actual.filter(i => i.idproducto !== idproducto))
  }

  const vaciar = () => setItems([])

  const totalItems = items.reduce((suma, i) => suma + i.cantidad, 0)
  const totalPrecio = items.reduce((suma, i) => suma + i.precio * i.cantidad, 0)

  return (
    <CarritoContext.Provider value={{ items, totalItems, totalPrecio, agregar, cambiarCantidad, quitar, vaciar }}>
      {children}
    </CarritoContext.Provider>
  )
}
