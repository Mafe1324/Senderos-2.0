import { Component, input, output } from '@angular/core';
import { Sendero } from '../../modelos/sendero';

@Component({
  selector: 'app-tarjeta-sendero',
  imports: [],
  templateUrl: './tarjeta-sendero.html',
  styleUrl: './tarjeta-sendero.css',
})
export class TarjetaSendero {
  readonly sendero = input.required<Sendero>();
  readonly esFavorito = input(false);
  readonly favorito = output<string>();

  protected alternar(): void {
    this.favorito.emit(this.sendero().id);
  }
}
