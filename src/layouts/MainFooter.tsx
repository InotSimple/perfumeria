import { Link } from "react-router"

export const MainFooter = () => {
    return (
        <footer className="bg-foreground py-12 text-white/70">
            <div className="contenedor grid gap-8 md:grid-cols-3">
                <div>
                    <p className="mb-3 font-heading text-2xl font-bold uppercase tracking-[0.3em] text-white">
                        Farid<span className="text-accent">.</span>
                    </p>
                    <p className="text-sm">Fragancias seleccionadas para cada ocasión.</p>
                </div>
                <ul className="list-none text-sm">
                    <li className="mb-2"><Link to="/tienda" className="hover:text-accent">Tienda</Link></li>
                    <li className="mb-2"><Link to="/proveedores" className="hover:text-accent">Proveedores</Link></li>
                    <li className="mb-2"><Link to="/oficinas" className="hover:text-accent">Oficinas</Link></li>
                    <li><Link to="/contactenos" className="hover:text-accent">Contáctenos</Link></li>
                </ul>
                <p className="text-sm md:text-right">2026 Todos los derechos reservados.</p>
            </div>
        </footer>
    )
}
