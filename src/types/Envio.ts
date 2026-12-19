export interface Envio {
  idempresaenvio: number;
  nombre: string;
  telefono: string;
  sitio_web: string;
  latitud: number;
  longitud: number;
}

export interface RespuestaEnvios {
  succes: boolean;
  data: Envio[];
}
