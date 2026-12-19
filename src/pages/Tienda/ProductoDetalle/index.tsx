import { useState } from "react"
import { Link, useParams } from "react-router"
import DOMPurify from "dompurify"
import { PageHeader } from "../../../components/PageHeader"
import { Cargando, ErrorConsulta } from "../../../components/EstadoConsulta"
import { Estrellas } from "../../../components/Estrellas"
import { useCarrito } from "../../../context/useCarrito"
import { formatoPrecio, precioFinal, tieneDescuento, urlImagen } from "../../../utils/precios"
import { useProductoDetalle } from "./useProductoDetalle"

export const ProductoDetalle = () => {
  const { idproducto } = useParams<{ idproducto: string }>()
  const { productos, cargando, error, hasProductos, refetch } = useProductoDetalle(Number(idproducto))
  const { agregar } = useCarrito()
  const [cantidad, setCantidad] = useState(1)
  const [agregado, setAgregado] = useState(false)

  if (cargando) return <div className="contenedor py-20"><Cargando /></div>
  if (error) return <div className="contenedor py-20"><ErrorConsulta mensaje={error} onReintentar={() => refetch()} /></div>
  if (!hasProductos) return <div className="contenedor py-20"><p>No se encontró el producto</p></div>

  const producto = productos[0]
  const final = precioFinal(producto)
  const rebajado = tieneDescuento(producto)

  const agregarAlCarrito = () => {
    agregar({
      idproducto: producto.idproducto,
      nombre: producto.nombre,
      precio: final,
      imagen: urlImagen(producto.imagenchica || producto.imagengrande)
    }, cantidad)
    setAgregado(true)
  }

  return (
    <>
      <PageHeader etiqueta={producto.categoria ?? ""} titulo={producto.nombre} subtitulo={producto.detalle ?? ""} />
      <section className="py-20">
        <div className="contenedor grid gap-12 md:grid-cols-2">
          <figure className="relative aspect-square bg-surface">
            <div aria-hidden="true" className="absolute inset-6 border border-foreground" />
            <img src={urlImagen(producto.imagengrande)} alt={producto.nombre} decoding="async" className="relative size-full object-contain p-14" />
          </figure>

          <div>
            <Estrellas valor={producto.rating ?? 0} />
            <p className="mt-4 text-3xl font-light">
              <span className="font-semibold text-accent">{formatoPrecio(final)}</span>
              {rebajado && <span className="ml-3 text-lg text-muted line-through">{formatoPrecio(producto.precio)}</span>}
            </p>

            <div className="my-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center border border-foreground">
                <button onClick={() => setCantidad(c => Math.max(1, c - 1))} className="size-14 cursor-pointer text-xl hover:bg-foreground hover:text-white" aria-label="Disminuir">−</button>
                <span className="min-w-10 text-center">{cantidad}</span>
                <button onClick={() => setCantidad(c => c + 1)} className="size-14 cursor-pointer text-xl hover:bg-foreground hover:text-white" aria-label="Aumentar">+</button>
              </div>
              <button onClick={agregarAlCarrito} className="btn btn-solid">Añadir al carrito</button>
              {agregado && <Link to="/carrito" className="text-sm font-semibold text-accent hover:underline">Ver carrito</Link>}
            </div>

            <h4 className="mb-2 border-b border-border pb-2 font-heading text-lg font-semibold uppercase">Descripción</h4>
            <div className="text-muted" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(producto.descripcion || "") }} />
          </div>
        </div>
      </section>
    </>
  )
}
