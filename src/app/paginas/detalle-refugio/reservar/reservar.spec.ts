import { TestBed } from '@angular/core/testing';
import Reservar from './reservar';
import { Reservas } from '../../../servicios/reservas';
import { REFUGIOS } from '../../../datos/refugios';

describe('Reservar', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Reservar] }).compileComponents();
  });

  function crear() {
    const fixture = TestBed.createComponent(Reservar);
    fixture.componentRef.setInput('refugio', REFUGIOS[1]); // El Frailejón: capacidad 6
    fixture.detectChanges();
    return fixture;
  }

  function escribir(input: HTMLInputElement, valor: string): void {
    input.value = valor;
    input.dispatchEvent(new Event('input'));
  }

  it('rechaza más personas que la capacidad del refugio', async () => {
    const fixture = crear();
    const [nombre, correo, personas] = fixture.nativeElement.querySelectorAll('input');
    escribir(nombre, 'Lucía');
    escribir(correo, 'lucia@club.test');
    escribir(personas, '8');
    fixture.nativeElement.querySelector('button').click();
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Supera la capacidad del refugio');
    expect(TestBed.inject(Reservas).total()).toBe(0);
  });

  it('con datos válidos reserva y queda sin cambios pendientes', async () => {
    const fixture = crear();
    const [nombre, correo, personas, noches] = fixture.nativeElement.querySelectorAll('input');
    escribir(nombre, 'Lucía');
    escribir(correo, 'lucia@club.test');
    escribir(personas, '4');
    escribir(noches, '2');
    expect(fixture.componentInstance.tieneCambios()).toBe(true);
    fixture.nativeElement.querySelector('button').click();
    await fixture.whenStable();
    expect(TestBed.inject(Reservas).lista()[0]).toEqual({
      refugioId: 'refugio-frailejon',
      nombre: 'Lucía',
      correo: 'lucia@club.test',
      personas: 4,
      noches: 2,
    });
    expect(fixture.componentInstance.tieneCambios()).toBe(false);
    expect(fixture.nativeElement.textContent).toContain('¡Reserva enviada!');
  });
});
