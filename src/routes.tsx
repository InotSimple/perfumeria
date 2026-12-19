import { createBrowserRouter } from "react-router"
import { RootLayout } from "./layouts/RootLayout"
import { Home } from "./pages/Home"
import { Contactenos } from "./pages/Contactenos"
import { Proyectos } from "./pages/Proyectos"
import { Empleados } from "./pages/Empleados"
import { Proveedores } from "./pages/Proveedores"
import { Oficinas } from "./pages/Oficinas"
import { Tienda } from "./pages/Tienda"
import { ProductoDetalle } from "./pages/Tienda/ProductoDetalle"
import { Carrito } from "./pages/Carrito"
import { Pagina404 } from "./pages/Pagina404"

export const router = createBrowserRouter([{
    path: "/",
    element: <RootLayout />,
    children: [
        { index: true, element: <Home /> },
        { path: "contactenos", element: <Contactenos /> },
        { path: "proyectos", element: <Proyectos /> },
        { path: "empleados", element: <Empleados /> },
        { path: "proveedores", element: <Proveedores /> },
        { path: "oficinas", element: <Oficinas /> },
        { path: "tienda", element: <Tienda /> },
        { path: "productodetalle/:idproducto", element: <ProductoDetalle /> },
        { path: "carrito", element: <Carrito /> },
        { path: "*", element: <Pagina404 /> },
    ]
}])
