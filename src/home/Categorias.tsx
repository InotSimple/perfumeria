import { useQuery } from "@tanstack/react-query"
import { Link } from "react-router"
import { Cargando, ErrorConsulta } from "../components/EstadoConsulta"
import { fetchCategorias } from "../services/categorias.service"
import { urlImagen } from "../utils/precios"

export const Categorias = () => {
  const { data = [], isPending, isError, error, refetch } = useQuery({
    queryKey: ["categorias"],
    queryFn: ({ signal }) => fetchCategorias(signal)
  })

  return (
    <section className="py-20">
      <div className="contenedor">
        {isPending ? (
          <Cargando />
        ) : isError ? (
          <ErrorConsulta mensaje={error.message} onReintentar={() => refetch()} />
        ) : (
          <div className="grid gap-12 md:grid-cols-3">
            {data.slice(0, 3).map(({ idcategoria, nombre, foto }) => (
              <Link key={idcategoria} to={`/tienda?categoria=${idcategoria}`} className="group relative ml-6 mt-6 block">
                <div aria-hidden="true" className="pointer-events-none absolute -left-6 -top-6 bottom-6 right-6 z-10 border border-foreground" />
                <figure className="relative aspect-4/3 overflow-hidden bg-surface">
                  <img src={urlImagen(foto)} alt={nombre} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <figcaption className="absolute inset-0 flex flex-col justify-end p-8">
                    <span className="font-script text-6xl leading-none text-white drop-shadow">{nombre}</span>
                    <span className="mt-2 text-lg text-white drop-shadow">Ver colección</span>
                  </figcaption>
                </figure>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
