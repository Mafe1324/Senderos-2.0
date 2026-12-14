import { Component, computed, inject, input } from '@angular/core';
import { Catalogo } from '../../../servicios/catalogo';

@Component({
  selector: 'app-mapa',
  imports: [],
  templateUrl: './mapa.html',
  styleUrl: './mapa.css',
})
export default class Mapa {
  readonly id = input.required<string>();
  private readonly catalogo = inject(Catalogo);
  protected readonly sendero = computed(() => this.catalogo.buscar(this.id()));
}
