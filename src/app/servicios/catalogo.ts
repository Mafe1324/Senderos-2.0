import { Service, computed, signal } from '@angular/core';
import { Dificultad, Sendero } from '../modelos/sendero';
import { SENDEROS } from '../datos/senderos';

@Service()
export class Catalogo {
  private readonly senderos = signal<Sendero[]>(SENDEROS);
  readonly todos = this.senderos.asReadonly();
  readonly total = computed(() => this.senderos().length);

  porDificultad(nivel: Dificultad): Sendero[] {
    return this.senderos().filter((s) => s.dificultad === nivel);
  }

  buscar(id: string): Sendero | undefined {
    return this.senderos().find((s) => s.id === id);
  }
}
