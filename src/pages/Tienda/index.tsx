import { PageHeader } from "../../components/PageHeader"
import { TiendaContenido } from "./TiendaContenido"

export const Tienda = () => {
  return (
    <>
      <PageHeader etiqueta="Nuestra colección" titulo="Tienda" subtitulo="Perfumes y fragancias de las mejores marcas." />
      <section className="py-20">
        <div className="mx-auto w-full max-w-screen-2xl px-6">
          <TiendaContenido />
        </div>
      </section>
    </>
  )
}
