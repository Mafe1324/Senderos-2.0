import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Refugio } from '../../modelos/refugio';

@Component({
  selector: 'app-tarjeta-refugio',
  imports: [RouterLink],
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
