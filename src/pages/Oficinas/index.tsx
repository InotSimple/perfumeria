import { PageHeader } from "../../components/PageHeader"
import { OficinasTabla } from "./OficinasTabla"

export const Oficinas = () => {
  return (
    <>
      <PageHeader etiqueta="Nuestras sedes" titulo="Oficinas" subtitulo="Estamos en los cinco continentes." />
      <section className="py-20">
        <div className="contenedor">
          <OficinasTabla />
        </div>
      </section>
    </>
  )
}
