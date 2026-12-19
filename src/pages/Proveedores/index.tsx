import { PageHeader } from "../../components/PageHeader"
import { Cargando, ErrorConsulta } from "../../components/EstadoConsulta"
import { useProveedores } from "./useProveedores"

const Contenido = () => {
  const { proveedores, cargando, error, hasProveedores, refetch } = useProveedores(10, 2)

  if (cargando) return <Cargando />
  if (error) return <ErrorConsulta mensaje={error} onReintentar={() => refetch()} />
  if (!hasProveedores) return <p>No hay proveedores registrados</p>

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-foreground text-white">
          <tr>
            {["Código", "Empresa", "Contacto", "Cargo", "Ciudad", "País"].map(h => (
              <th key={h} className="px-5 py-4 text-xs font-bold uppercase tracking-wide">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border border-b border-border">
          {proveedores.map(({ idproveedor, nombreempresa, nombrecontacto, cargocontacto, ciudad, pais }) => (
            <tr key={idproveedor} className="transition-colors hover:bg-surface">
              <td className="px-5 py-4">{idproveedor}</td>
              <td className="px-5 py-4 font-semibold">{nombreempresa}</td>
              <td className="px-5 py-4">{nombrecontacto}</td>
              <td className="px-5 py-4">{cargocontacto}</td>
              <td className="px-5 py-4">{ciudad}</td>
              <td className="px-5 py-4">{pais}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const Proveedores = () => {
  return (
    <>
      <PageHeader etiqueta="Nuestros aliados" titulo="Proveedores" subtitulo="Conoce a los proveedores y socios que respaldan nuestras fragancias." />
      <section className="py-20">
        <div className="contenedor">
          <Contenido />
        </div>
      </section>
    </>
  )
}
