import { TestBed } from '@angular/core/testing';
import Mapa from './mapa';

describe('Mapa', () => {
  it('muestra el mapa del sendero del id heredado', async () => {
    await TestBed.configureTestingModule({ imports: [Mapa] }).compileComponents();
    const fixture = TestBed.createComponent(Mapa);
    fixture.componentRef.setInput('id', 'canon-viento');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h3')?.textContent).toContain('Mapa de Cañón del Viento');
    expect(el.textContent).toContain('Sierra Roja · 980 m de subida');
  });
});
