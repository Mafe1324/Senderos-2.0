import { Service, computed, signal } from '@angular/core';

@Service()
export class Recientes {
  private readonly ids = signal<string[]>([]);
  readonly lista = this.ids.asReadonly();
  // Práctica guiada 1: ¿hay algo en la lista?
  readonly hay = computed(() => this.ids().length > 0);

  visitar(id: string): void {
    // El nuevo va al frente, sin repetir, y se guardan máximo 3.
    this.ids.update((ids) => [id, ...ids.filter((x) => x !== id)].slice(0, 3));
  }

  // Práctica guiada 2: set reemplaza el valor; no necesita el anterior.
  limpiar(): void {
    this.ids.set([]);
  }
}
