import Heading from "../../components/Headings"
import { Cargando, ErrorConsulta } from "../../components/EstadoConsulta"
import { ProductosCategoria } from "./Productos"
import { useCategorias } from "./useCategorias"

export const TiendaContenido = () => {
  const {
    categorias, cargando, error, hasCategorias, refetch, seleccionarCategoria,
    idcategoriaSeleccionada, nombreCategoriaSeleccionada, totalCategoriaSeleccionada
  } = useCategorias()

  if (cargando) return <Cargando />
  if (error) return <ErrorConsulta mensaje={error} onReintentar={() => refetch()} />
  if (!hasCategorias) return <p>No hay categorías registradas</p>

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <aside className="w-full md:w-1/3 lg:w-1/4 xl:w-1/5 px-3">
        <Heading level={3} className="text-muted">Categorías</Heading>
        <ul>
          {categorias.map(({ idcategoria, nombre, descripcion, total }) => (
            <li key={idcategoria}>
              <button
                title={descripcion}
                onClick={() => seleccionarCategoria(idcategoria, nombre, total)}
                className={`w-full cursor-pointer py-1 text-left transition-colors hover:text-accent ${idcategoria === idcategoriaSeleccionada ? "font-semibold text-accent" : ""}`}>
                {nombre} ({total})
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <div className="w-full md:w-2/3 lg:w-3/4 xl:w-4/5 px-3">
        <Heading level={3} className="text-muted">{nombreCategoriaSeleccionada}</Heading>
        <p>Hay {totalCategoriaSeleccionada} items en total</p>
        <ProductosCategoria codigoCategoria={idcategoriaSeleccionada} />
      </div>
    </div>
  )
}
