import { Conductor, Envio } from '../types';

export const conductores: Conductor[] = [
  {
    id: 1,
    nombre: 'Juan Pérez',
    telefono: '8112345678',
  },
  {
    id: 2,
    nombre: 'María López',
    telefono: '8111111111',
  },
  {
    id: 3,
    nombre: 'Carlos Sánchez',
    telefono: '8122222222',
  },
];

export const envios: Envio[] = [
  {
    id: 1,
    codigoRastreo: 'VEY001',
    destino: 'Monterrey',
    estado: 'En tránsito',
    conductorId: 1,
  },
  {
    id: 2,
    codigoRastreo: 'VEY002',
    destino: 'Guadalupe',
    estado: 'Entregado',
    conductorId: 2,
  },
  {
    id: 3,
    codigoRastreo: 'VEY003',
    destino: 'Apodaca',
    estado: 'Pendiente',
    conductorId: 3,
  },
];