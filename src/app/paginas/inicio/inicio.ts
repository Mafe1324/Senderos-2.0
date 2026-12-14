import { Component, inject, signal } from '@angular/core';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';
import { TarjetaRefugio } from '../../componentes/tarjeta-refugio/tarjeta-refugio';
import { Catalogo } from '../../servicios/catalogo';
import { Refugios } from '../../servicios/refugios';
import { Favoritos } from '../../servicios/favoritos';
import { Mochila } from '../../servicios/mochila';

@Component({
  imports: [TarjetaSendero, TarjetaRefugio],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  protected readonly catalogo = inject(Catalogo);
  protected readonly favoritos = inject(Favoritos);
  protected readonly mochila = inject(Mochila);
  protected readonly refugios = inject(Refugios);
  protected readonly reservas = signal(0);

  protected reservar(_id: string): void {
    this.reservas.update((n) => n + 1);
  }
}
