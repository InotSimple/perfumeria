import { Link, useNavigate } from "react-router"

export const Pagina404 = () => {
  const navigate = useNavigate()

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-3">
        <p className="mb-2 text-8xl font-extrabold text-accent">404</p>
        <h1 className="mb-4 text-3xl font-bold md:text-4xl">Página no encontrada</h1>
        <p className="max-w-xl text-muted">
          No encontramos la página que buscas. Es posible que haya cambiado de dirección o que el enlace no sea correcto.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="rounded-full bg-primary px-6 py-3 text-center font-semibold text-background hover:bg-secondary">
            Volver al inicio
          </Link>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="cursor-pointer rounded-full border border-border bg-surface px-6 py-3 font-semibold hover:bg-surface-subtle">
            Volver atrás
          </button>
        </div>
      </div>
    </section>
  )
}
