import { Cargando, ErrorConsulta } from "../../components/EstadoConsulta"
import { ProductosCategoria } from "./Productos"
import { useCategorias } from "./useCategorias"

export const TiendaContenido = () => {
  const { categorias, cargando, error, hasCategorias, refetch, seleccionarCategoria, seleccionada } = useCategorias()

  if (cargando) return <Cargando />
  if (error) return <ErrorConsulta mensaje={error} onReintentar={() => refetch()} />
  if (!hasCategorias || !seleccionada) return <p>No hay categorías registradas</p>

  return (
    <div className="flex flex-col gap-12 md:flex-row">
      <aside className="w-full md:w-1/4 xl:w-1/5">
        <h3 className="mb-4 border-b border-foreground pb-3 font-heading text-lg font-semibold uppercase">Categorías</h3>
        <ul className="list-none">
          {categorias.map(({ idcategoria, nombre, descripcion, total }) => (
            <li key={idcategoria}>
              <button
                title={descripcion}
                onClick={() => seleccionarCategoria(idcategoria)}
                className={`w-full cursor-pointer py-2 text-left transition-colors hover:text-accent ${idcategoria === seleccionada.idcategoria ? "font-bold text-accent" : ""}`}>
                {nombre} <span className="text-muted">({total})</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <div className="w-full md:w-3/4 xl:w-4/5">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
          <h2 className="mb-0 font-heading text-2xl font-light uppercase">{seleccionada.nombre}</h2>
          <p className="mb-0 text-sm text-muted">{seleccionada.total} productos</p>
        </div>
        <ProductosCategoria codigoCategoria={seleccionada.idcategoria} />
      </div>
    </div>
  )
}
