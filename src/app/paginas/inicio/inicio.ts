import { Component, signal } from '@angular/core';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';
import { TarjetaRefugio } from '../../componentes/tarjeta-refugio/tarjeta-refugio';
import { SENDEROS } from '../../datos/senderos';
import { REFUGIOS } from '../../datos/refugios';

@Component({
  imports: [TarjetaSendero, TarjetaRefugio],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  protected readonly senderos = SENDEROS;
  protected readonly refugios = REFUGIOS;
  protected readonly favoritos = signal<string[]>([]);
  protected readonly reservas = signal(0);

  protected alternar(id: string): void {
    this.favoritos.update((ids) =>
      ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
    );
  }

  protected reservar(_id: string): void {
    this.reservas.update((n) => n + 1);
  }
}
