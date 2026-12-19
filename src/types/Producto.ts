export interface Producto {
    idproducto: number;
    nombre: string;
    precio: number;
    preciorebajado: number;
    destacado: number;
    imagenchica: string;

    imagengrande: string;
    stack: number;
    detalle: string;
    rating: number;
    valoraciones: number;

    descripcion: string;
    categoria: string;
    proveedor: string;
    telefono: string;
    pais: string;
}

export interface RespuestaProductos {
  succes: boolean;
  data: Producto[];
}
