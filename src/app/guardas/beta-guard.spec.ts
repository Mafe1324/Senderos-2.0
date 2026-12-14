import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';
import { Config } from '../servicios/config';

describe('betaGuard', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('sin beta, /mapa-3d cae en la página no encontrada', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/mapa-3d');
    expect(harness.routeNativeElement?.textContent).toContain('Este sendero no existe');
  });

  it('con beta, /mapa-3d muestra la página', async () => {
    TestBed.inject(Config).activarBeta();
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/mapa-3d');
    expect(harness.routeNativeElement?.textContent).toContain('Mapa en 3D (beta)');
  });
});
