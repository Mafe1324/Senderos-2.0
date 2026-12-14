import { Service, signal } from '@angular/core';

export interface Salida {
  senderoId: string;
  responsable: string;
  correo: string;
  personas: number;
}

@Service()
export class Salidas {
  private readonly salidas = signal<Salida[]>([]);
  readonly lista = this.salidas.asReadonly();

  agendar(salida: Salida): void {
    this.salidas.update((lista) => [...lista, salida]);
  }
}
