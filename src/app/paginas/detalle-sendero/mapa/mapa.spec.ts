import { TestBed } from '@angular/core/testing';
import Mapa from './mapa';
import { SENDEROS } from '../../../datos/senderos';

describe('Mapa', () => {
  it('muestra el mapa del sendero heredado', async () => {
    await TestBed.configureTestingModule({ imports: [Mapa] }).compileComponents();
    const fixture = TestBed.createComponent(Mapa);
    fixture.componentRef.setInput('sendero', SENDEROS[2]);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h3')?.textContent).toContain('Mapa de Cañón del Viento');
    expect(el.textContent).toContain('Sierra Roja · 980 m de subida');
  });
});
