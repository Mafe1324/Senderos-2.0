import { Service, computed } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Refugio } from '../modelos/refugio';

@Service()
export class Refugios {
  private readonly recurso = httpResource<Refugio[]>(() => '/datos/refugios.json', {
    defaultValue: [],
  });

  // Lectura segura: con error, la lista queda vacía en vez de romper la página.
  readonly todos = computed(() => (this.recurso.hasValue() ? this.recurso.value() : []));
  readonly cargando = this.recurso.isLoading;
  readonly error = this.recurso.error;
  readonly total = computed(() => this.todos().length);

  porSendero(id: string): Refugio[] {
    return this.todos().filter((r) => r.senderoId === id);
  }
}
