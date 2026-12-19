import { useQuery } from "@tanstack/react-query"
import { Cargando, ErrorConsulta } from "../components/EstadoConsulta"
import { SectionTitle } from "../components/SectionTitle"
import { fetchEnvios } from "../services/envios.service"

export const Envios = () => {
  const { data = [], isPending, isError, error, refetch } = useQuery({
    queryKey: ["envios"],
    queryFn: ({ signal }) => fetchEnvios(signal)
  })

  return (
    <section className="py-20">
      <div className="contenedor">
        <SectionTitle etiqueta="Entregas" titulo="Empresas de envío" className="mb-12" />
        {isPending ? (
          <Cargando />
        ) : isError ? (
          <ErrorConsulta mensaje={error.message} onReintentar={() => refetch()} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-foreground text-white">
                <tr>
                  {["Código", "Empresa", "Teléfono", "Sitio web", "Latitud", "Longitud"].map(h => (
                    <th key={h} className="px-5 py-4 text-xs font-bold uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border border-b border-border">
                {data.map(({ idempresaenvio, nombre, telefono, sitio_web, latitud, longitud }) => (
                  <tr key={idempresaenvio} className="transition-colors hover:bg-surface">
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
