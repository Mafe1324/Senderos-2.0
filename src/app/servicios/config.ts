import { Service, signal } from '@angular/core';

@Service()
export class Config {
  // Funciones en prueba: apagadas por defecto.
  private readonly betaActiva = signal(false);
  readonly beta = this.betaActiva.asReadonly();

  activarBeta(): void {
    this.betaActiva.set(true);
  }
}
