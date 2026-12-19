import { Cargando, ErrorConsulta } from "../../../components/EstadoConsulta"
import { ProductoCard } from "../../../components/ProductoCard"
import { useProductos } from "./useProductos"

interface ProductosProps {
  codigoCategoria: number
}

export const ProductosCategoria = ({ codigoCategoria }: ProductosProps) => {
  const { productos, cargando, error, hasProductos, refetch } = useProductos(codigoCategoria)

  if (cargando) return <Cargando />
  if (error) return <ErrorConsulta mensaje={error} onReintentar={() => refetch()} />
  if (!hasProductos) return <p>No hay productos registrados</p>

  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {productos.map(producto => <ProductoCard key={producto.idproducto} producto={producto} />)}
    </div>
  )
}
