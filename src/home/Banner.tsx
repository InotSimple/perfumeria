import { Link } from "react-router"
import Heading from "../components/Headings"

export const Banner = () => {
  return (
    <section className="relative overflow-hidden bg-surface-subtle">
      <p aria-hidden="true" className="pointer-events-none absolute left-1/4 top-6 mb-0 select-none font-script text-[10rem] leading-none text-accent/20 md:text-[18rem]">
        Perfume
      </p>

      <div className="contenedor relative grid min-h-136 items-center gap-10 py-16 md:grid-cols-2">
        <div>
          <Heading level={1} className="mb-8! leading-tight!">
            Fragancia<br />perfecta
          </Heading>
          <p className="max-w-lg text-muted">
            Descubre perfumes y fragancias seleccionadas de proveedores de distintos países, pensadas para cada momento del día.
          </p>
          <Link to="/tienda" className="btn mt-8">Descubrir</Link>
        </div>

        <div className="relative mx-auto hidden aspect-square w-full max-w-md md:block" aria-hidden="true">
          <div className="absolute inset-8 rounded-full bg-accent/15" />
          <div className="absolute inset-0 rounded-full border border-accent/40" />
          <svg viewBox="0 0 200 260" className="relative size-full p-16">
            <defs>
              <linearGradient id="vidrio" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F6C7AF" />
                <stop offset="1" stopColor="#EE9B78" />
              </linearGradient>
            </defs>
            <rect x="82" y="8" width="36" height="34" fill="#1B1B1B" />
            <rect x="92" y="42" width="16" height="16" fill="#1B1B1B" />
            <rect x="40" y="58" width="120" height="180" rx="10" fill="url(#vidrio)" stroke="#1B1B1B" strokeWidth="2" />
            <rect x="62" y="110" width="76" height="70" fill="#FFFFFF" fillOpacity="0.85" stroke="#1B1B1B" strokeWidth="1" />
            <text x="100" y="150" textAnchor="middle" fontFamily="Raleway, sans-serif" fontSize="14" letterSpacing="4" fill="#1B1B1B">FARID</text>
          </svg>
        </div>
      </div>
    </section>
  )
}
