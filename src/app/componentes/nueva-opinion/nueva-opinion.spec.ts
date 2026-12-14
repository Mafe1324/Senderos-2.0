import { TestBed } from '@angular/core/testing';
import { NuevaOpinion } from './nueva-opinion';

describe('NuevaOpinion', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [NuevaOpinion] }).compileComponents();
  });

  function escribir(el: HTMLInputElement | HTMLTextAreaElement, valor: string): void {
    el.value = valor;
    el.dispatchEvent(new Event('input'));
    el.dispatchEvent(new Event('blur')); // marca el campo como tocado
  }

  it('avisa si la opinión es muy corta', async () => {
    const fixture = TestBed.createComponent(NuevaOpinion);
    await fixture.whenStable();
    escribir(fixture.nativeElement.querySelector('textarea'), 'Bonito');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Usa al menos 10 caracteres');
  });

  it('el botón está desactivado mientras el formulario es inválido', async () => {
    const fixture = TestBed.createComponent(NuevaOpinion);
    await fixture.whenStable();
    const boton = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(boton.disabled).toBe(true);
  });

  it('con datos válidos emite la opinión y limpia el formulario', async () => {
    const fixture = TestBed.createComponent(NuevaOpinion);
    let recibida: unknown;
    fixture.componentInstance.publicada.subscribe((o) => (recibida = o));
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const [autor, estrellas] = el.querySelectorAll('input');
    escribir(autor, 'Ana');
    escribir(el.querySelector('textarea')!, 'Muy buena señalización en todo el camino.');
    escribir(estrellas, '4');
    await fixture.whenStable();
    (el.querySelector('button') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(recibida).toEqual({
      autor: 'Ana',
      texto: 'Muy buena señalización en todo el camino.',
      estrellas: 4,
    });
    expect((autor as HTMLInputElement).value).toBe('');
  });
});
