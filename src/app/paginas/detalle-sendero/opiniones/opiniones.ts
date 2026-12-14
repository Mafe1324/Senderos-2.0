import { Component, input } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Opinion } from '../../../modelos/opinion';

@Component({
  selector: 'app-opiniones',
  templateUrl: './opiniones.html',
  styleUrl: './opiniones.css',
})
// export default permite que la ruta devuelva import() directo.
export default class Opiniones {
  readonly id = input.required<string>();

  // La URL lee this.id(): si cambia el sendero, el recurso vuelve a pedir.
  protected readonly opiniones = httpResource<Opinion[]>(
    () => `/datos/opiniones/${this.id()}.json`,
    { defaultValue: [] },
  );
}
