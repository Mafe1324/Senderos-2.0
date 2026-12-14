import { Component, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Sendero } from '../../modelos/sendero';

@Component({
  selector: 'app-detalle-sendero',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './detalle-sendero.html',
  styleUrl: './detalle-sendero.css',
})
export class DetalleSendero {
  // Llega listo desde el resolver (resolve: { sendero }): ya no busca en el catálogo.
  readonly sendero = input.required<Sendero>();
  private readonly router = inject(Router);

  protected volver(): void {
    const dificultad = this.sendero().dificultad;
    this.router.navigate(['/senderos'], { queryParams: { dificultad } });
  }

  protected volverALista(): void {
    this.router.navigate(['/senderos'], { queryParams: { orden: 'distancia' } });
  }
}
