import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MisFavoritos } from './mis-favoritos';
import { Favoritos } from '../../servicios/favoritos';

describe('MisFavoritos', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MisFavoritos],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('avisa cuando no hay favoritos', async () => {
    const fixture = TestBed.createComponent(MisFavoritos);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Aún no guardas senderos');
  });

  it('lista los senderos guardados en el servicio', async () => {
    TestBed.inject(Favoritos).alternar('laguna-condor');
    const fixture = TestBed.createComponent(MisFavoritos);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('li')?.textContent).toContain('Laguna del Cóndor');
  });
});
