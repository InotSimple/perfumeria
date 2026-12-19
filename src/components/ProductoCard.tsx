import { useState } from "react"
import { Link } from "react-router"
import { useCarrito } from "../context/useCarrito"
import type { Producto } from "../types/Producto"
import { formatoPrecio, precioFinal, tieneDescuento, urlImagen } from "../utils/precios"
import { Estrellas } from "./Estrellas"

export const ProductoCard = ({ producto }: { producto: Producto }) => {
    const { agregar } = useCarrito()
    const [agregado, setAgregado] = useState(false)

    const { idproducto, nombre, precio, imagenchica, rating } = producto
    const imagen = urlImagen(imagenchica)
    const rebajado = tieneDescuento(producto)
    const final = precioFinal(producto)

    const alAgregar = () => {
        agregar({ idproducto, nombre, precio: final, imagen })
        setAgregado(true)
        setTimeout(() => setAgregado(false), 1500)
    }

    return (
        <article className="text-center">
            <figure className="relative aspect-square bg-surface">
                {rebajado && (
                    <span className="absolute left-0 top-3 z-10 bg-foreground px-4 py-2 text-sm font-semibold uppercase text-white">
                        Oferta
                    </span>
                )}
                <div aria-hidden="true" className="absolute inset-5 border border-foreground" />
                <Link to={`/productodetalle/${idproducto}`} className="block size-full">
                    <img src={imagen} alt={nombre} loading="lazy" decoding="async" className="relative size-full object-contain p-10" />
                </Link>
            </figure>

            <div className="mt-6">
                <Estrellas valor={rating ?? 0} />
                <Link to={`/productodetalle/${idproducto}`}>
                    <h3 className="my-4 font-heading text-xl font-light hover:text-accent">{nombre}</h3>
                </Link>
            </div>

            <div className="flex border border-foreground">
                <button
                    onClick={alAgregar}
                    className="flex-1 cursor-pointer px-2 py-4 text-xs font-semibold uppercase transition-colors hover:bg-foreground hover:text-white sm:text-sm">
                    {agregado ? "Añadido ✓" : "Añadir al carrito"}
                </button>
                <div className="flex items-center gap-2 border-l border-foreground px-4 text-sm">
                    {rebajado && <span className="text-muted line-through">{formatoPrecio(precio)}</span>}
                    <span className="font-semibold text-accent">{formatoPrecio(final)}</span>
                </div>
            </div>
        </article>
    )
}
