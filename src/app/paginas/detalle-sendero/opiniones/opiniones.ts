import { Component, input, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Estrellas, Opinion } from '../../../modelos/opinion';
import { NuevaOpinion } from '../../../componentes/nueva-opinion/nueva-opinion';

@Component({
  selector: 'app-opiniones',
  imports: [NuevaOpinion],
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

  // Opiniones publicadas en esta visita (enviarlas al servidor sería un POST con HttpClient).
  protected readonly nuevas = signal<Opinion[]>([]);

  protected agregar(o: { autor: string; texto: string; estrellas: number }): void {
    // El formulario ya validó que estrellas está entre 1 y 5.
    this.nuevas.update((lista) => [...lista, { ...o, estrellas: o.estrellas as Estrellas }]);
  }
}
