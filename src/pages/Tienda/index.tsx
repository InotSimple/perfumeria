import { PageHeader } from "../../components/PageHeader"
import { TiendaContenido } from "./TiendaContenido"

export const Tienda = () => {
  return (
    <>
      <PageHeader etiqueta="Buenos precios" titulo="Tienda" subtitulo="Las mejores marcas del mundo." />
      <section className="py-20">
        <div className="max-w-screen-2xl mx-auto px-3">
          <TiendaContenido />
        </div>
      </section>
    </>
  )
}
