import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Refugio } from '../../modelos/refugio';

@Component({
  selector: 'app-detalle-refugio',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './detalle-refugio.html',
  styleUrl: './detalle-refugio.css',
})
export class DetalleRefugio {
  // Llega listo desde refugioResolver (resolve: { refugio }).
  readonly refugio = input.required<Refugio>();
}
