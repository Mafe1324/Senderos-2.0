import { Service, computed, signal } from '@angular/core';

export interface Reserva {
  refugioId: string;
  nombre: string;
  correo: string;
  personas: number;
  noches: number;
}

@Service()
export class Reservas {
  private readonly reservas = signal<Reserva[]>([]);
  readonly lista = this.reservas.asReadonly();
  readonly total = computed(() => this.reservas().length);

  reservar(reserva: Reserva): void {
    this.reservas.update((lista) => [...lista, reserva]);
  }
}
