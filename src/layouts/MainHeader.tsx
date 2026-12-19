import { useState } from "react"
import { Link, NavLink } from "react-router"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBagShopping, faBars, faXmark } from "@fortawesome/free-solid-svg-icons"
import { useCarrito } from "../context/useCarrito"

const NAV_ITEMS = [
    { id: "inicio", etiqueta: "Inicio", ruta: "/" },
    { id: "tienda", etiqueta: "Tienda", ruta: "/tienda" },
    { id: "proyectos", etiqueta: "Proyectos", ruta: "/proyectos" },
    { id: "proveedores", etiqueta: "Proveedores", ruta: "/proveedores" },
    { id: "oficinas", etiqueta: "Oficinas", ruta: "/oficinas" },
    { id: "empleados", etiqueta: "Empleados", ruta: "/empleados" },
    { id: "contactenos", etiqueta: "Contáctenos", ruta: "/contactenos" },
]

const estiloLink = ({ isActive }: { isActive: boolean }) =>
    `block border-b-2 py-2 text-sm font-semibold uppercase tracking-wide transition-colors hover:text-accent ${isActive ? "border-accent" : "border-transparent"}`

export const MainHeader = () => {
    const { totalItems } = useCarrito()
    const [abierto, setAbierto] = useState(false)

    return (
        <header className="sticky top-0 z-50 border-b border-border bg-white">
            <div className="contenedor flex items-center justify-between gap-6 py-5">
                <Link to="/" className="font-heading text-2xl font-bold uppercase tracking-[0.3em]">
                    Farid<span className="text-accent">.</span>
                </Link>

                <nav aria-label="Principal" className="hidden lg:block">
                    <ul className="flex items-center gap-8 list-none">
                        {NAV_ITEMS.map(item => (
                            <li key={item.id}>
                                <NavLink to={item.ruta} end={item.ruta === "/"} className={estiloLink}>{item.etiqueta}</NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-5">
                    <Link to="/carrito" title="Ver carrito" className="relative text-xl hover:text-accent">
                        <FontAwesomeIcon icon={faBagShopping} />
                        <span className="absolute -bottom-2 -right-3 grid size-5 place-items-center rounded-full bg-accent text-[11px] font-bold text-white">
                            {totalItems}
                        </span>
                    </Link>
                    <button
                        className="cursor-pointer text-xl lg:hidden"
                        onClick={() => setAbierto(a => !a)}
                        aria-label="Abrir menú">
                        <FontAwesomeIcon icon={abierto ? faXmark : faBars} />
                    </button>
                </div>
            </div>

            {abierto && (
                <nav aria-label="Principal móvil" className="border-t border-border bg-white lg:hidden">
                    <ul className="contenedor list-none py-3">
                        {NAV_ITEMS.map(item => (
                            <li key={item.id} onClick={() => setAbierto(false)}>
                                <NavLink to={item.ruta} end={item.ruta === "/"} className={estiloLink}>{item.etiqueta}</NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </header>
    )
}
