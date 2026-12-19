import { Link, useNavigate } from "react-router"

export const Pagina404 = () => {
  const navigate = useNavigate()

  return (
    <section className="bg-surface-subtle py-24 text-center">
      <div className="contenedor">
        <p className="mb-0 font-script text-6xl leading-none text-accent">Ups</p>
        <p className="mb-2 font-heading text-9xl font-extralight">404</p>
        <h1 className="mb-4 font-heading text-2xl font-light uppercase">Página no encontrada</h1>
        <p className="mx-auto max-w-md text-muted">
          No encontramos la página que buscas. Es posible que haya cambiado de dirección o que el enlace no sea correcto.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link to="/" className="btn btn-solid">Volver al inicio</Link>
          <button type="button" onClick={() => navigate(-1)} className="btn">Volver atrás</button>
        </div>
      </div>
    </section>
  )
}
