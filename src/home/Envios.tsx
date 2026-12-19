import { useQuery } from "@tanstack/react-query"
import Heading from "../components/Headings"
import { Cargando, ErrorConsulta } from "../components/EstadoConsulta"
import { fetchEnvios } from "../services/envios.service"

export const Envios = () => {
  const { data = [], isPending, isError, error, refetch } = useQuery({
    queryKey: ["envios"],
    queryFn: ({ signal }) => fetchEnvios(signal)
  })

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-3">
        <Heading level={2} className="text-muted">Empresas de envíos</Heading>
        {isPending ? (
          <Cargando />
        ) : isError ? (
          <ErrorConsulta mensaje={error.message} onReintentar={() => refetch()} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full bg-background rounded-2xl text-left text-sm">
              <thead className="bg-primary text-background">
                <tr>
                  {["Código", "Empresa", "Teléfono", "Sitio Web", "Latitud", "Longitud"].map(h => (
                    <th key={h} className="px-5 py-4 text-xs font-bold uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.map(({ idempresaenvio, nombre, telefono, sitio_web, latitud, longitud }) => (
                  <tr key={idempresaenvio} className="hover:bg-surface-subtle transition-colors">
                    <td className="px-5 py-4">{idempresaenvio}</td>
                    <td className="px-5 py-4 font-semibold">{nombre}</td>
                    <td className="px-5 py-4">{telefono}</td>
                    <td className="px-5 py-4"><a href={sitio_web} target="_blank" rel="noreferrer" className="text-accent hover:underline">{sitio_web}</a></td>
                    <td className="px-5 py-4">{latitud}</td>
                    <td className="px-5 py-4">{longitud}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}
