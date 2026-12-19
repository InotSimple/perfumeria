export interface Oficina {
  idoficina: number;
  nombre: string;
  direccion: string;
  telefono: string;
  ciudad: string;
  pais: string;
  latitud: number;
  longitud: number;
}

export interface RespuestaOficinas {
  succes: boolean;
  data: Oficina[];
}
