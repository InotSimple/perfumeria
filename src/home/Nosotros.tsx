import { Link } from "react-router"
import Heading from "../components/Headings"

export const Nosotros = () => {
  return (
    <section className="bg-surface-subtle py-20">
      <div className="contenedor grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="mb-0 font-script text-6xl leading-none text-accent">Sobre nosotros</p>
          <Heading level={2}>Fragancias para cada momento</Heading>
          <p className="text-muted">
            Trabajamos con proveedores de varios países para reunir en un solo lugar perfumes y productos de cuidado personal. Nuestro equipo y nuestras oficinas están al servicio de que encuentres la fragancia que va contigo.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/tienda" className="btn btn-solid">Ir a la tienda</Link>
            <Link to="/contactenos" className="btn">Contáctenos</Link>
          </div>
        </div>
        <div aria-hidden="true" className="relative ml-6 mt-6 aspect-4/3 bg-surface">
          <div className="absolute -left-6 -top-6 bottom-6 right-6 border border-foreground" />
          <p className="absolute inset-0 mb-0 grid place-items-center font-script text-9xl text-accent/60">Farid</p>
        </div>
      </div>
    </section>
  )
}
