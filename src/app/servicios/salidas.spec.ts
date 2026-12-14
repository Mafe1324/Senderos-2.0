import { TestBed } from '@angular/core/testing';
import { Salidas } from './salidas';

describe('Salidas', () => {
  it('agenda una salida sin mutar la lista', () => {
    const salidas = TestBed.inject(Salidas);
    const antes = salidas.lista();
    salidas.agendar({ senderoId: 'canon-viento', responsable: 'Lucía', correo: 'l@club.test', personas: 3 });
    expect(salidas.lista().length).toBe(1);
    expect(antes.length).toBe(0);
  });
});
