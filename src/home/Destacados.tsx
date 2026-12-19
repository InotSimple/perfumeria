import { useQuery } from "@tanstack/react-query"
import { Link } from "react-router"
import { Cargando, ErrorConsulta } from "../components/EstadoConsulta"
import { ProductoCard } from "../components/ProductoCard"
import { SectionTitle } from "../components/SectionTitle"
import { fetchCategorias } from "../services/categorias.service"
import { fetchProductos } from "../services/productos.service"

export const Destacados = () => {
  const categorias = useQuery({
    queryKey: ["categorias"],
    queryFn: ({ signal }) => fetchCategorias(signal)
  })

  const idcategoria = categorias.data?.[0]?.idcategoria

  const productos = useQuery({
    queryKey: ["productos", idcategoria],
    queryFn: ({ signal }) => fetchProductos(idcategoria as number, signal),
    enabled: idcategoria !== undefined
  })

  const lista = [...(productos.data ?? [])]
    .sort((a, b) => Number(b.destacado) - Number(a.destacado))
    .slice(0, 8)

  return (
    <section className="pb-20">
      <div className="contenedor">
        <SectionTitle etiqueta="Lo mejor" titulo="Productos más vendidos" className="mb-14" />
        {categorias.isError ? (
          <ErrorConsulta mensaje={categorias.error.message} onReintentar={() => categorias.refetch()} />
        ) : productos.isError ? (
          <ErrorConsulta mensaje={productos.error.message} onReintentar={() => productos.refetch()} />
        ) : categorias.isPending || productos.isPending ? (
          <Cargando />
        ) : (
          <>
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {lista.map(producto => <ProductoCard key={producto.idproducto} producto={producto} />)}
            </div>
            <div className="mt-14 text-center">
              <Link to="/tienda" className="btn">Ver toda la tienda</Link>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
