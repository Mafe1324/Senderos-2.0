import { Component, input } from '@angular/core';
import { Sendero } from '../../../modelos/sendero';

@Component({
  selector: 'app-resumen',
  imports: [],
  templateUrl: './resumen.html',
  styleUrl: './resumen.css',
})
export class Resumen {
  // Heredado: el dato del resolver del padre también llega a las hijas.
  readonly sendero = input.required<Sendero>();
}
