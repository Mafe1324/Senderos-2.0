import { TestBed } from '@angular/core/testing';
import { Resumen } from './resumen';
import { SENDEROS } from '../../../datos/senderos';

describe('Resumen', () => {
  it('muestra la descripción y las cifras del sendero', async () => {
    await TestBed.configureTestingModule({ imports: [Resumen] }).compileComponents();
    const fixture = TestBed.createComponent(Resumen);
    fixture.componentRef.setInput('sendero', SENDEROS[2]);
    await fixture.whenStable();
    const texto = fixture.nativeElement.textContent as string;
    expect(texto).toContain('paredes rojizas');
    expect(texto).toContain('14 km · 980 m de desnivel');
  });
});
