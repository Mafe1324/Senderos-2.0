import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Refugio } from '../../../modelos/refugio';

@Component({
  selector: 'app-info-refugio',
  imports: [RouterLink],
  templateUrl: './info-refugio.html',
  styleUrl: './info-refugio.css',
})
export class InfoRefugio {
  // Heredado del resolver del padre.
  readonly refugio = input.required<Refugio>();
}
