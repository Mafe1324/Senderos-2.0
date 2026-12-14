import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Catalogo } from '../../servicios/catalogo';

@Component({
  selector: 'app-detalle-sendero',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './detalle-sendero.html',
  styleUrl: './detalle-sendero.css',
})
export class DetalleSendero {
  // Se llama igual que el parámetro :id de la ruta.
  readonly id = input.required<string>();
  private readonly catalogo = inject(Catalogo);
  private readonly router = inject(Router);

  protected readonly sendero = computed(() => this.catalogo.buscar(this.id()));

  protected volver(): void {
    const dificultad = this.sendero()?.dificultad;
    this.router.navigate(['/senderos'], { queryParams: { dificultad } });
  }

  protected volverALista(): void {
    this.router.navigate(['/senderos'], { queryParams: { orden: 'distancia' } });
  }
}
