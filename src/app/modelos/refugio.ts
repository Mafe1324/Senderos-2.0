export type Servicio = 'camas' | 'cocina' | 'baños';

export interface Refugio {
  readonly id: string;
  nombre: string;
  capacidad: number;
  senderoId: string;
  tieneAgua: boolean;
  servicios: Servicio[];
}
