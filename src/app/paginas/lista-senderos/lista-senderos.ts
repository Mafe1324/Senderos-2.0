import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';
import { Dificultad } from '../../modelos/sendero';
import { Catalogo } from '../../servicios/catalogo';
import { Favoritos } from '../../servicios/favoritos';

@Component({
  selector: 'app-lista-senderos',
  imports: [TarjetaSendero, RouterLink],
  templateUrl: './lista-senderos.html',
  styleUrl: './lista-senderos.css',
})
export class ListaSenderos {
  // Llega desde ?dificultad=… ; sin consulta vale undefined.
  readonly dificultad = input<Dificultad>();
  protected readonly catalogo = inject(Catalogo);
  protected readonly favoritos = inject(Favoritos);
  protected readonly niveles: Dificultad[] = ['baja', 'media', 'alta'];

  protected readonly visibles = computed(() => {
    const nivel = this.dificultad();
    return nivel ? this.catalogo.porDificultad(nivel) : this.catalogo.todos();
  });
}
