import { Component, computed, inject, input } from '@angular/core';
import { Sendero } from '../../../modelos/sendero';
import { Refugios } from '../../../servicios/refugios';

@Component({
  selector: 'app-resumen',
  imports: [],
  templateUrl: './resumen.html',
  styleUrl: './resumen.css',
})
export class Resumen {
  // Heredado: el dato del resolver del padre también llega a las hijas.
  readonly sendero = input.required<Sendero>();
  protected readonly refugios = inject(Refugios);
  protected readonly cercanos = computed(() => this.refugios.porSendero(this.sendero().id));
}
