import { Component, computed, input, output } from '@angular/core';
import { Sendero } from '../../modelos/sendero';
import { RouterLink } from '@angular/router';
import { InsigniaDistancia } from '../insignia-distancia/insignia-distancia';
import { regionEnUrl } from '../../utilidades/region-url';

@Component({
  selector: 'app-tarjeta-sendero',
  imports: [InsigniaDistancia, RouterLink],
  templateUrl: './tarjeta-sendero.html',
  styleUrl: './tarjeta-sendero.css',
})
export class TarjetaSendero {
  readonly sendero = input.required<Sendero>();
  readonly esFavorito = input(false);
  readonly favorito = output<string>();
  protected readonly regionUrl = computed(() => regionEnUrl(this.sendero().region));

  protected alternar(): void {
    this.favorito.emit(this.sendero().id);
  }
}
