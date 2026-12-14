import { Component, inject, input, signal } from '@angular/core';
import { FormField, FormRoot, email, form, max, min, required } from '@angular/forms/signals';
import { Refugio } from '../../../modelos/refugio';
import { Reservas } from '../../../servicios/reservas';
import { ConCambios } from '../../../guardas/cambios-guard';

const VACIA = { nombre: '', correo: '', personas: 1, noches: 1 };

@Component({
  selector: 'app-reservar',
  imports: [FormField, FormRoot],
  templateUrl: './reservar.html',
  styleUrl: './reservar.css',
})
// Diferida: export default para que la ruta devuelva import() directo.
export default class Reservar implements ConCambios {
  // Heredado del resolver del detalle del refugio.
  readonly refugio = input.required<Refugio>();
  private readonly reservas = inject(Reservas);
  protected readonly enviada = signal(false);
  protected readonly modelo = signal({ ...VACIA });

  protected readonly reserva = form(
    this.modelo,
    (campo) => {
      required(campo.nombre, { message: 'Escribe a nombre de quién va la reserva' });
      required(campo.correo, { message: 'El correo es obligatorio' });
      email(campo.correo, { message: 'Ese correo no es válido' });
      min(campo.personas, 1, { message: 'Debe ir al menos 1 persona' });
      // El máximo depende del refugio: una función en vez de un número fijo.
      max(campo.personas, () => this.refugio().capacidad, {
        message: 'Supera la capacidad del refugio',
      });
      min(campo.noches, 1, { message: 'Reserva al menos 1 noche' });
      max(campo.noches, 3, { message: 'Se puede reservar máximo 3 noches' });
    },
    {
      submission: {
        action: async (f) => {
          this.reservas.reservar({ refugioId: this.refugio().id, ...this.modelo() });
          this.enviada.set(true);
          f().reset({ ...VACIA });
        },
      },
    },
  );

  tieneCambios(): boolean {
    return this.reserva().dirty();
  }
}
