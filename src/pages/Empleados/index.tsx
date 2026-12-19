import { PageHeader } from "../../components/PageHeader"
import { EmpleadosTabla } from "./EmpleadosTabla"

export const Empleados = () => {
  return (
    <>
      <PageHeader etiqueta="Nuestro equipo" titulo="Empleados" subtitulo="Conoce a las personas que forman parte de nuestro equipo y hacen posible cada pedido." />
      <section className="py-20">
        <div className="contenedor">
          <EmpleadosTabla />
        </div>
      </section>
    </>
  )
}
