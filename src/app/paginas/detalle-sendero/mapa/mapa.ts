import { Component, input } from '@angular/core';
import { Sendero } from '../../../modelos/sendero';

@Component({
  selector: 'app-mapa',
  imports: [],
  templateUrl: './mapa.html',
  styleUrl: './mapa.css',
})
export default class Mapa {
  // Heredado del resolver del detalle.
  readonly sendero = input.required<Sendero>();
}
