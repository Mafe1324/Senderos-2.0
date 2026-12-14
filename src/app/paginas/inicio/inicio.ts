import { Component, signal } from '@angular/core';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';
import { SENDEROS } from '../../datos/senderos';

@Component({
  imports: [TarjetaSendero],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  protected readonly senderos = SENDEROS;
  protected readonly favoritos = signal<string[]>([]);

  protected alternar(id: string): void {
    this.favoritos.update((ids) =>
      ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
    );
  }
}
