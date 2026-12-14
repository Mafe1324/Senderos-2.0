import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TarjetaRefugio } from '../../componentes/tarjeta-refugio/tarjeta-refugio';
import { Refugios } from '../../servicios/refugios';

@Component({
  selector: 'app-lista-refugios',
  imports: [TarjetaRefugio, RouterLink],
  templateUrl: './lista-refugios.html',
  styleUrl: './lista-refugios.css',
})
export class ListaRefugios {
  // Llega desde ?agua=si : opción de vista que se puede compartir en la URL.
  readonly agua = input<string>();
  protected readonly refugios = inject(Refugios);

  protected readonly visibles = computed(() =>
    this.agua() === 'si'
      ? this.refugios.todos().filter((r) => r.tieneAgua)
      : this.refugios.todos(),
  );
}
