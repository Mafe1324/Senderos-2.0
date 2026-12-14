import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalogo } from '../../servicios/catalogo';
import { Favoritos } from '../../servicios/favoritos';
import { Sendero } from '../../modelos/sendero';

@Component({
  selector: 'app-mis-favoritos',
  imports: [RouterLink],
  templateUrl: './mis-favoritos.html',
  styleUrl: './mis-favoritos.css',
})
export class MisFavoritos {
  private readonly catalogo = inject(Catalogo);
  private readonly favoritos = inject(Favoritos);

  // Convierte los ids guardados en senderos completos.
  protected readonly senderos = computed(() =>
    this.favoritos
      .lista()
      .map((id) => this.catalogo.buscar(id))
      .filter((s): s is Sendero => s !== undefined),
  );
}
