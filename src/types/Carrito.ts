export interface ItemCarrito {
  idproducto: number;
  nombre: string;
  precio: number;
  imagen: string;
  cantidad: number;
}

export type NuevoItemCarrito = Omit<ItemCarrito, "cantidad">
