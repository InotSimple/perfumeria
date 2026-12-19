import { PageHeader } from "../../components/PageHeader"
import { EmpleadosTabla } from "./EmpleadosTabla"

export const Empleados = () => {
  return (
    <>
      <PageHeader etiqueta="Nuestro equipo" titulo="Empleados" subtitulo="Conoce a las personas que forman parte de nuestro equipo y hacen posible cada proyecto." />
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-3">
          <EmpleadosTabla />
        </div>
      </section>
    </>
  )
}
