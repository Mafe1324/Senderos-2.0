import { TestBed } from '@angular/core/testing';
import Fotos from './fotos';

describe('Fotos', () => {
  it('muestra 3 marcadores, todos con texto alternativo', async () => {
    await TestBed.configureTestingModule({ imports: [Fotos] }).compileComponents();
    const fixture = TestBed.createComponent(Fotos);
    fixture.componentRef.setInput('id', 'laguna-condor');
    await fixture.whenStable();
    const imagenes = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('img'));
    expect(imagenes.length).toBe(3);
    for (const img of imagenes) {
      expect(img.getAttribute('alt')).toContain('Laguna del Cóndor');
    }
  });
});
