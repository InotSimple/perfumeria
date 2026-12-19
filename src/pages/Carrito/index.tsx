import { Link } from "react-router"
import { PageHeader } from "../../components/PageHeader"
import { useCarrito } from "../../context/useCarrito"

export const Carrito = () => {
  const { items, totalItems, totalPrecio, cambiarCantidad, quitar, vaciar } = useCarrito()

  return (
    <>
      <PageHeader etiqueta="Tu compra" titulo="Carrito" subtitulo="Revisa los productos que elegiste antes de finalizar tu pedido." />
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-3">
          {items.length === 0 ? (
            <div>
              <p className="text-muted">Tu carrito está vacío.</p>
              <Link to="/tienda" className="mt-4 inline-block rounded-full bg-primary px-6 py-3 font-semibold text-background hover:bg-secondary">
                Ir a la tienda
              </Link>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-3">
              <ul className="lg:col-span-2 divide-y divide-border rounded-2xl bg-surface">
                {items.map(({ idproducto, nombre, precio, imagen, cantidad }) => (
                  <li key={idproducto} className="flex flex-wrap items-center gap-4 p-4">
                    <img src={imagen} alt={nombre} className="size-20 rounded-lg object-cover" />
                    <div className="flex-1 min-w-40">
                      <Link to={`/productodetalle/${idproducto}`} className="font-semibold hover:text-accent">{nombre}</Link>
                      <p className="mb-0 text-sm text-muted">S/ {precio.toFixed(2)} c/u</p>
                    </div>
                    <div className="flex items-center rounded-full border border-border">
                      <button onClick={() => cambiarCantidad(idproducto, cantidad - 1)} disabled={cantidad <= 1} className="size-9 cursor-pointer disabled:opacity-40" aria-label="Disminuir">−</button>
                      <span className="min-w-8 text-center">{cantidad}</span>
                      <button onClick={() => cambiarCantidad(idproducto, cantidad + 1)} className="size-9 cursor-pointer" aria-label="Aumentar">+</button>
                    </div>
                    <p className="mb-0 w-24 text-right font-semibold">S/ {(precio * cantidad).toFixed(2)}</p>
                    <button onClick={() => quitar(idproducto)} className="cursor-pointer text-sm text-danger hover:underline">Quitar</button>
                  </li>
                ))}
              </ul>

              <aside className="h-fit rounded-2xl bg-surface p-6">
                <h2 className="mb-4 text-xl font-bold">Resumen</h2>
                <p className="flex justify-between"><span>Productos</span><span>{totalItems}</span></p>
                <p className="flex justify-between text-lg font-semibold"><span>Total</span><span>S/ {totalPrecio.toFixed(2)}</span></p>
                <button onClick={vaciar} className="mt-3 w-full cursor-pointer rounded-full border border-border px-6 py-3 hover:bg-surface-subtle">
                  Vaciar carrito
                </button>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
