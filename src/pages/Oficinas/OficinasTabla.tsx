import { Cargando, ErrorConsulta } from "../../components/EstadoConsulta"
import { useOficinas } from "./useOficinas"

export const OficinasTabla = () => {
  const query = useOficinas()

  if (query.isPending) return <Cargando />
  if (query.isError) return <ErrorConsulta mensaje={query.error.message} onReintentar={() => query.refetch()} />

  const oficinas = query.data
  if (!oficinas || oficinas.length === 0) {
    return <p>No hay oficinas registradas</p>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-foreground text-white">
          <tr>
            {["Código", "Nombre", "Dirección", "Teléfono", "Ciudad", "País", "Latitud", "Longitud"].map(h => (
              <th key={h} className="px-5 py-4 text-xs font-bold uppercase tracking-wide">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border border-b border-border">
          {oficinas.map(({ idoficina, nombre, direccion, telefono, ciudad, pais, latitud, longitud }) => (
            <tr key={idoficina} className="transition-colors hover:bg-surface">
              <td className="px-5 py-4">{idoficina}</td>
              <td className="px-5 py-4 font-semibold">{nombre}</td>
              <td className="px-5 py-4">{direccion}</td>
              <td className="px-5 py-4">{telefono}</td>
              <td className="px-5 py-4">{ciudad}</td>
              <td className="px-5 py-4">{pais}</td>
              <td className="px-5 py-4">{latitud}</td>
              <td className="px-5 py-4">{longitud}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
