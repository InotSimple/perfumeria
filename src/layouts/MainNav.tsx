import { NavLink } from "react-router"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faShoppingBasket } from "@fortawesome/free-solid-svg-icons"
import { useCarrito } from "../context/useCarrito"

const NAV_ITEMS = [
    { id: "inicio", etiqueta: "Inicio", titulo: "Página principal", ruta: "/" },
    { id: "proyectos", etiqueta: "Proyectos", titulo: "Nuestro trabajo", ruta: "/proyectos" },
    { id: "proveedores", etiqueta: "Proveedores", titulo: "Nuestros aliados", ruta: "/proveedores" },
    { id: "oficinas", etiqueta: "Oficinas", titulo: "Nuestras sedes", ruta: "/oficinas" },
    { id: "empleados", etiqueta: "Empleados", titulo: "Nuestro equipo", ruta: "/empleados" },
    { id: "tienda", etiqueta: "Tienda", titulo: "Fragancias y productos", ruta: "/tienda" },
    { id: "contactenos", etiqueta: "Contáctenos", titulo: "Siempre en comunicación", ruta: "/contactenos" },
]

const estiloLink = ({ isActive }: { isActive: boolean }) =>
    `block px-3 py-2 text-sm font-semibold transition-colors hover:text-accent ${isActive ? "text-accent" : "text-foreground"}`

export const MainNav = () => {
    const { totalItems } = useCarrito()

    return (
        <nav aria-label="Principal" className="sticky top-0 z-50 border-y border-border bg-surface">
            <div className="max-w-7xl mx-auto px-3">
                <ul className="flex flex-wrap items-center list-none">
                    {NAV_ITEMS.map(item => (
                        <li key={item.id}>
                            <NavLink to={item.ruta} end={item.ruta === "/"} title={item.titulo} className={estiloLink}>
                                {item.etiqueta}
                            </NavLink>
                        </li>
                    ))}
                    <li className="ml-auto">
                        <NavLink to="/carrito" title="Ver carrito" className={estiloLink}>
                            <FontAwesomeIcon icon={faShoppingBasket} />
                            <span className="ml-2 inline-block min-w-5 rounded-full bg-accent px-1.5 text-center text-xs text-white">{totalItems}</span>
                        </NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    )
}
