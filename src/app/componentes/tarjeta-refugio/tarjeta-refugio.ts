import { Component, input, output } from '@angular/core';
import { Refugio } from '../../modelos/refugio';

@Component({
  selector: 'app-tarjeta-refugio',
  imports: [],
  templateUrl: './tarjeta-refugio.html',
  styleUrl: './tarjeta-refugio.css',
})
export class TarjetaRefugio {
  readonly refugio = input.required<Refugio>();
  readonly reservar = output<string>();

  protected pedirReserva(): void {
    this.reservar.emit(this.refugio().id);
  }
}
