export interface Empleado {
    idempleado: number;
    nombres: string;
    apellidos: string;
    cargo: string;
    ciudad: string;
    pais: string;
    tratamiento: string;
    responsabilidad: string;
    foto: string;
}

export interface RespuestaEmpleados {
  succes: boolean;
  data: Empleado[];
}
