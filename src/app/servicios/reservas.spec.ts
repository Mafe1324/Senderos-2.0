import { TestBed } from '@angular/core/testing';
import { Reservas } from './reservas';

describe('Reservas', () => {
  it('guarda una reserva y cuenta el total', () => {
    const reservas = TestBed.inject(Reservas);
    reservas.reservar({
      refugioId: 'refugio-roca-alta',
      nombre: 'Lucía',
      correo: 'lucia@club.test',
      personas: 2,
      noches: 1,
    });
    expect(reservas.total()).toBe(1);
  });
});
