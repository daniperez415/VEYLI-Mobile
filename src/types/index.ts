export interface Conductor {
  id: number;
  nombre: string;
  telefono: string;
}

export interface Envio {
  id: number;
  codigoRastreo: string;
  destino: string;
  estado: string;
  conductorId: number;
}