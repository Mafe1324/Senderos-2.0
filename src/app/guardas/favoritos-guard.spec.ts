import { TestBed } from '@angular/core/testing';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';
import { Favoritos } from '../servicios/favoritos';
import { proveerServidorFalso } from '../pruebas/servidor-falso';

describe('favoritosGuard', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), proveerServidorFalso()],
    });
  });

  it('sin favoritos redirige a la lista con aviso', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/favoritos');
    expect(TestBed.inject(Router).url).toBe('/senderos?aviso=sin-favoritos');
    expect(harness.routeNativeElement?.textContent).toContain(
      'Guarda un sendero para ver tus favoritos',
    );
  });

  it('con un favorito deja entrar', async () => {
    TestBed.inject(Favoritos).alternar('laguna-condor');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/favoritos');
    await harness.fixture.whenStable(); // espera los datos del catálogo
    expect(TestBed.inject(Router).url).toBe('/favoritos');
    expect(harness.routeNativeElement?.textContent).toContain('Laguna del Cóndor');
  });
});
