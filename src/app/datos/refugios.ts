import { Refugio } from '../modelos/refugio';

// Datos de ficción. Cada senderoId corresponde a un id de SENDEROS.
export const REFUGIOS: Refugio[] = [
  {
    id: 'refugio-roca-alta',
    nombre: 'Refugio Roca Alta',
    capacidad: 12,
    senderoId: 'canon-viento',
    tieneAgua: true,
    servicios: ['camas', 'cocina', 'baños'],
  },
  {
    id: 'refugio-frailejon',
    nombre: 'Refugio El Frailejón',
    capacidad: 6,
    senderoId: 'laguna-condor',
    tieneAgua: false,
    servicios: ['camas'],
  },
];
