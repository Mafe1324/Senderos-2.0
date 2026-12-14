import { TestBed } from '@angular/core/testing';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';
import { proveerServidorFalso } from '../pruebas/servidor-falso';

describe('refugioResolver', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), proveerServidorFalso()],
    });
  });

  it('entrega el refugio al detalle antes de pintarlo', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/refugios/refugio-roca-alta');
    expect(harness.routeNativeElement?.querySelector('h2')?.textContent).toContain(
      'Refugio Roca Alta',
    );
  });

  it('si el id no existe, redirige a la página no encontrada', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/refugios/refugio-fantasma');
    expect(TestBed.inject(Router).url).toBe('/no-encontrada');
  });
});
