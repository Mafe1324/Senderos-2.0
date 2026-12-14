import { Service, computed, signal } from '@angular/core';

export interface ObjetoMochila {
  nombre: string;
  listo: boolean;
}

@Service()
export class Mochila {
  private readonly objetos = signal<ObjetoMochila[]>([]);
  readonly lista = this.objetos.asReadonly();
  readonly faltan = computed(() => this.objetos().filter((o) => !o.listo).length);

  agregar(nombre: string): void {
    // Si ya está en la mochila no se repite.
    this.objetos.update((lista) =>
      lista.some((o) => o.nombre === nombre) ? lista : [...lista, { nombre, listo: false }],
    );
  }

  marcar(nombre: string): void {
    // map devuelve una lista nueva con un objeto nuevo: no se muta nada.
    this.objetos.update((lista) =>
      lista.map((o) => (o.nombre === nombre ? { ...o, listo: true } : o)),
    );
  }
}
