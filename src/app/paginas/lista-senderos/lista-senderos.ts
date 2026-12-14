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
  // Llega desde ?orden=… ; se llama igual que la clave de la consulta.
  readonly orden = input<'nombre' | 'distancia'>();
  // Llega desde ?aviso=… cuando el guard de favoritos redirige aquí.
  readonly aviso = input<string>();
  protected readonly catalogo = inject(Catalogo);
  protected readonly favoritos = inject(Favoritos);
  protected readonly niveles: Dificultad[] = ['baja', 'media', 'alta'];

  protected readonly visibles = computed(() => {
    const nivel = this.dificultad();
    const lista = nivel ? this.catalogo.porDificultad(nivel) : this.catalogo.todos();
    // Se copia con [...lista] antes de sort: sort cambia el arreglo original.
    switch (this.orden()) {
      case 'distancia':
        return [...lista].sort((a, b) => a.distanciaKm - b.distanciaKm);
      case 'nombre':
        return [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
      default:
        return lista;
    }
  });
}
