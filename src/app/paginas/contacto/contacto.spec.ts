import { TestBed } from '@angular/core/testing';
import { Contacto } from './contacto';

describe('Contacto', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Contacto] }).compileComponents();
  });

  function escribir(el: HTMLInputElement | HTMLTextAreaElement, valor: string): void {
    el.value = valor;
    el.dispatchEvent(new Event('input'));
  }

  it('tiene tres campos, cada uno con su etiqueta', async () => {
    const fixture = TestBed.createComponent(Contacto);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('label input, label textarea').length).toBe(3);
  });

  it('inválido: no envía y explica cada error', async () => {
    const fixture = TestBed.createComponent(Contacto);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const [, correo] = el.querySelectorAll('input');
    escribir(correo, 'correo-malo');
    escribir(el.querySelector('textarea')!, 'Muy corto');
    el.querySelector('button')!.click();
    await fixture.whenStable();
    const texto = el.textContent ?? '';
    expect(texto).toContain('Escribe tu nombre');
    expect(texto).toContain('Ese correo no es válido');
    expect(texto).toContain('Usa al menos 20 caracteres');
    expect(texto).not.toContain('¡Gracias!');
  });

  it('no regaña antes de escribir: sin errores al abrir', async () => {
    const fixture = TestBed.createComponent(Contacto);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.error').length).toBe(0);
  });

  it('válido: muestra el éxito y queda sin cambios pendientes', async () => {
    const fixture = TestBed.createComponent(Contacto);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const [nombre, correo] = el.querySelectorAll('input');
    escribir(nombre, 'Camilo');
    escribir(correo, 'camilo@club.test');
    escribir(el.querySelector('textarea')!, 'Quiero unirme al club y salir los sábados.');
    expect(fixture.componentInstance.tieneCambios()).toBe(true);
    el.querySelector('button')!.click();
    await fixture.whenStable();
    expect(el.textContent).toContain('¡Gracias! Recibimos tu mensaje');
    expect(fixture.componentInstance.tieneCambios()).toBe(false);
  });
});
