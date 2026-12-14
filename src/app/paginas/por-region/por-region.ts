import { Component, computed, inject, input } from '@angular/core';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';
import { Catalogo } from '../../servicios/catalogo';
import { regionEnUrl } from '../../utilidades/region-url';

@Component({
  selector: 'app-por-region',
  imports: [TarjetaSendero],
  templateUrl: './por-region.html',
  styleUrl: './por-region.css',
})
export class PorRegion {
  // Llega desde el parámetro :region de la ruta.
  readonly region = input.required<string>();
  private readonly catalogo = inject(Catalogo);

  protected readonly visibles = computed(() =>
    this.catalogo.todos().filter((s) => regionEnUrl(s.region) === this.region()),
  );
}
