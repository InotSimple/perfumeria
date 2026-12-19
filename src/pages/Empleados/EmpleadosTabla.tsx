import Heading from "../../components/Headings"
import { Cargando, ErrorConsulta } from "../../components/EstadoConsulta"
import { CONFIG } from "../../config"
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
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {empleados.map(({ idempleado, nombres, apellidos, cargo, foto }) => (
        <article key={idempleado} className="bg-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
          <figure className="overflow-hidden">
            <img src={`${CONFIG.API_URL}/${foto}`} alt={`${nombres} ${apellidos}`} loading="lazy" decoding="async" />
          </figure>
          <div className="p-5">
            <Heading level={4}>{nombres + ' ' + apellidos}</Heading>
            <p className="text-sm text-muted">{cargo}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
