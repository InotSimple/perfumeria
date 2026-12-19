import { Cargando, ErrorConsulta } from "../../components/EstadoConsulta"
import { urlImagen } from "../../utils/precios"
import { useEmpleados } from "./useEmpleados"

export const EmpleadosTabla = () => {
  const query = useEmpleados()

  if (query.isPending) return <Cargando />
  if (query.isError) return <ErrorConsulta mensaje={query.error.message} onReintentar={() => query.refetch()} />

  const empleados = query.data
  if (!empleados || empleados.length === 0) {
    return <p>No hay empleados registrados</p>
  }

  return (
    <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {empleados.map(({ idempleado, nombres, apellidos, cargo, foto }) => (
        <article key={idempleado} className="text-center">
          <figure className="aspect-square overflow-hidden bg-surface">
            <img src={urlImagen(foto)} alt={`${nombres} ${apellidos}`} loading="lazy" decoding="async" className="size-full object-cover" />
          </figure>
          <h3 className="mb-1 mt-4 font-heading text-lg font-medium">{nombres + ' ' + apellidos}</h3>
          <p className="text-sm text-accent">{cargo}</p>
        </article>
      ))}
    </div>
  )
}
