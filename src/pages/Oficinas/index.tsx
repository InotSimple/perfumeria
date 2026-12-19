import { PageHeader } from "../../components/PageHeader"
import { OficinasTabla } from "./OficinasTabla"

export const Oficinas = () => {
  return (
    <>
      <PageHeader etiqueta="Nuestras sedes" titulo="Oficinas" subtitulo="Estamos en los cinco continentes." />
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-3">
          <OficinasTabla />
        </div>
      </section>
    </>
  )
}
