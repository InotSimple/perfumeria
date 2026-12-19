import { Link } from "react-router"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faShoppingBasket } from "@fortawesome/free-solid-svg-icons"
import Heading from "../../../components/Headings"
import { Cargando, ErrorConsulta } from "../../../components/EstadoConsulta"
import { CONFIG } from "../../../config"
import { useCarrito } from "../../../context/useCarrito"
import { useProductos } from "./useProductos"

interface ProductosProps {
  codigoCategoria: number
}

export const ProductosCategoria = ({ codigoCategoria }: ProductosProps) => {
  const { productos, cargando, error, hasProductos, refetch } = useProductos(codigoCategoria)
  const { agregar } = useCarrito()

  if (cargando) return <Cargando />
  if (error) return <ErrorConsulta mensaje={error} onReintentar={() => refetch()} />
  if (!hasProductos) return <p>No hay productos registrados</p>

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {productos.map(({ idproducto, nombre, precio, preciorebajado, imagenchica }) => {
        const imageURL = `${CONFIG.API_URL}/${imagenchica || "imagenes/nofoto.jpg"}`
        const tieneDescuento = preciorebajado > 0
        const precioFinal = tieneDescuento ? preciorebajado : precio
        const porcentajeDescuento = ((preciorebajado / precio - 1) * 100).toFixed(0) + "%"

        return (
          <article key={idproducto} className="bg-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
            <figure className="relative overflow-hidden">
              <Link to={`/productodetalle/${idproducto}`}>
                <img src={imageURL} alt={nombre} loading="lazy" decoding="async" />
              </Link>
              {tieneDescuento && (
                <span className="absolute top-3 left-3 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold text-white">
                  {porcentajeDescuento}
                </span>
              )}
            </figure>
            <div className="p-5">
              <Heading level={4}>{nombre}</Heading>
              <p className="flex items-center gap-2">
                <span className="font-semibold">S/ {precioFinal.toFixed(2)}</span>
                {tieneDescuento && (
                  <span className="text-xs text-muted line-through">S/ {precio.toFixed(2)}</span>
                )}
                <button
                  title="Añadir al carrito"
                  onClick={() => agregar({ idproducto, nombre, precio: precioFinal, imagen: imageURL })}
                  className="ml-auto cursor-pointer text-accent hover:text-primary">
                  <FontAwesomeIcon icon={faShoppingBasket} />
                </button>
              </p>
            </div>
          </article>
        )
      })}
    </div>
  )
}
