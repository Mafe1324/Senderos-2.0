import { Component, computed, inject, input } from '@angular/core';
import { Catalogo } from '../../../servicios/catalogo';

@Component({
  selector: 'app-resumen',
  imports: [],
  templateUrl: './resumen.html',
  styleUrl: './resumen.css',
})
export class Resumen {
  // id heredado: la hija recibe el :id del padre como input.
  readonly id = input.required<string>();
  private readonly catalogo = inject(Catalogo);
  protected readonly sendero = computed(() => this.catalogo.buscar(this.id()));
}
