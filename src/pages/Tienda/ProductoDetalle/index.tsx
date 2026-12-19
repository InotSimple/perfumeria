import { useState } from "react"
import { Link, useParams } from "react-router"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faStar as fasStar } from "@fortawesome/free-solid-svg-icons"
import { faStar as farStar } from "@fortawesome/free-regular-svg-icons"
import DOMPurify from "dompurify"
import { PageHeader } from "../../../components/PageHeader"
import { Cargando, ErrorConsulta } from "../../../components/EstadoConsulta"
import { CONFIG } from "../../../config"
import { useCarrito } from "../../../context/useCarrito"
import { useProductoDetalle } from "./useProductoDetalle"

export const ProductoDetalle = () => {
  const { idproducto } = useParams<{ idproducto: string }>()
  const { productos, cargando, error, hasProductos, refetch } = useProductoDetalle(Number(idproducto))
  const { agregar } = useCarrito()
  const [cantidad, setCantidad] = useState(1)
  const [agregado, setAgregado] = useState(false)

  if (cargando) return <div className="max-w-7xl mx-auto px-3 py-20"><Cargando /></div>
  if (error) return <div className="max-w-7xl mx-auto px-3 py-20"><ErrorConsulta mensaje={error} onReintentar={() => refetch()} /></div>
  if (!hasProductos) return <div className="max-w-7xl mx-auto px-3 py-20"><p>No se encontró el producto</p></div>

  const producto = productos[0]
  const imageURL = `${CONFIG.API_URL}/${producto.imagengrande || "imagenes/nofoto.jpg"}`
  const promedio = producto.rating ?? 0
  const precioFinal = producto.preciorebajado > 0 ? producto.preciorebajado : producto.precio

  const agregarAlCarrito = () => {
    agregar({
      idproducto: producto.idproducto,
      nombre: producto.nombre,
      precio: precioFinal,
      imagen: `${CONFIG.API_URL}/${producto.imagenchica || producto.imagengrande || "imagenes/nofoto.jpg"}`
    }, cantidad)
    setAgregado(true)
  }

  return (
    <>
      <PageHeader etiqueta={producto.categoria ?? ""} titulo={producto.nombre} subtitulo={producto.detalle} />
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-3 grid md:grid-cols-2 gap-10">
          <img src={imageURL} alt={producto.nombre} loading="lazy" decoding="async" className="rounded-2xl" />
          <div>
            <div className="mb-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <FontAwesomeIcon key={index} icon={index < promedio ? fasStar : farStar} className="text-amber-400" />
              ))}
            </div>
            <p className="text-2xl font-semibold">
              S/ {precioFinal.toFixed(2)}
              {producto.preciorebajado > 0 && (
                <span className="ml-3 text-base font-normal text-muted line-through">S/ {producto.precio.toFixed(2)}</span>
              )}
            </p>
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border border-border bg-surface">
                <button onClick={() => setCantidad(c => Math.max(1, c - 1))} className="size-10 cursor-pointer" aria-label="Disminuir">−</button>
                <span className="min-w-8 text-center">{cantidad}</span>
                <button onClick={() => setCantidad(c => c + 1)} className="size-10 cursor-pointer" aria-label="Aumentar">+</button>
              </div>
              <button onClick={agregarAlCarrito} className="cursor-pointer rounded-full bg-primary px-6 py-3 font-semibold text-background hover:bg-secondary">
                Añadir al carrito
              </button>
              {agregado && <Link to="/carrito" className="text-sm font-semibold text-accent hover:underline">Ver carrito</Link>}
            </div>
            <h4 className="mb-2 font-semibold">Descripción</h4>
            <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(producto.descripcion || "") }} />
          </div>
        </div>
      </section>
    </>
  )
}
