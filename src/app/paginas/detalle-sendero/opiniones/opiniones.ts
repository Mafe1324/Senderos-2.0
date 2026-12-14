import { Component, input } from '@angular/core';
import { OPINIONES } from '../../../datos/opiniones';

@Component({
  selector: 'app-opiniones',
  templateUrl: './opiniones.html',
  styleUrl: './opiniones.css',
})
// export default permite que la ruta devuelva import() directo.
export default class Opiniones {
  readonly id = input.required<string>();
  protected readonly opiniones = OPINIONES;
}
