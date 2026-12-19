import { Link } from "react-router"
import { PageHeader } from "../../components/PageHeader"
import { useCarrito } from "../../context/useCarrito"
import { formatoPrecio } from "../../utils/precios"

export const Carrito = () => {
  const { items, totalItems, totalPrecio, cambiarCantidad, quitar, vaciar } = useCarrito()

  return (
    <>
      <PageHeader etiqueta="Tu compra" titulo="Carrito" subtitulo="Revisa los productos que elegiste antes de finalizar tu pedido." />
      <section className="py-20">
        <div className="contenedor">
          {items.length === 0 ? (
            <div className="text-center">
              <p className="text-muted">Tu carrito está vacío.</p>
              <Link to="/tienda" className="btn btn-solid mt-4">Ir a la tienda</Link>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-3">
              <ul className="list-none divide-y divide-border border-y border-border lg:col-span-2">
                {items.map(({ idproducto, nombre, precio, imagen, cantidad }) => (
                  <li key={idproducto} className="flex flex-wrap items-center gap-5 py-5">
                    <img src={imagen} alt={nombre} className="size-24 bg-surface object-contain p-2" />
                    <div className="min-w-40 flex-1">
                      <Link to={`/productodetalle/${idproducto}`} className="font-heading text-lg hover:text-accent">{nombre}</Link>
                      <p className="mb-0 text-sm text-muted">{formatoPrecio(precio)} c/u</p>
                    </div>
                    <div className="flex items-center border border-foreground">
                      <button onClick={() => cambiarCantidad(idproducto, cantidad - 1)} disabled={cantidad <= 1} className="size-10 cursor-pointer hover:bg-foreground hover:text-white disabled:opacity-40" aria-label="Disminuir">−</button>
                      <span className="min-w-8 text-center">{cantidad}</span>
                      <button onClick={() => cambiarCantidad(idproducto, cantidad + 1)} className="size-10 cursor-pointer hover:bg-foreground hover:text-white" aria-label="Aumentar">+</button>
                    </div>
                    <p className="mb-0 w-24 text-right font-semibold text-accent">{formatoPrecio(precio * cantidad)}</p>
                    <button onClick={() => quitar(idproducto)} className="cursor-pointer text-sm text-danger hover:underline">Quitar</button>
                  </li>
                ))}
              </ul>

              <aside className="h-fit bg-surface p-8">
                <h2 className="mb-6 border-b border-foreground pb-3 font-heading text-xl font-semibold uppercase">Resumen</h2>
                <p className="flex justify-between"><span>Productos</span><span>{totalItems}</span></p>
                <p className="flex justify-between text-xl font-semibold"><span>Total</span><span className="text-accent">{formatoPrecio(totalPrecio)}</span></p>
                <button onClick={vaciar} className="btn mt-6 w-full">Vaciar carrito</button>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
