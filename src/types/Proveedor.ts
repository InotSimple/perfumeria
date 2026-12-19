export interface Proveedor {
  idproveedor: number;
  nombreempresa: string;
  nombrecontacto: string;
  cargocontacto: string;
  ciudad: string;
  pais: string;
}

export interface RespuestaProveedores {
  success: boolean;
  paginacion: {
    total_filas: number,
    filas_pagina: number,
    numero_pagina: number
  }
  data: Proveedor[];
}
