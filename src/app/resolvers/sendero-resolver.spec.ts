import { TestBed } from '@angular/core/testing';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';
import { proveerServidorFalso } from '../pruebas/servidor-falso';

describe('senderoResolver', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), proveerServidorFalso()],
    });
  });

  it('entrega el sendero al detalle antes de pintarlo', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/senderos/canon-viento');
    expect(harness.routeNativeElement?.querySelector('h2')?.textContent).toContain(
      'Cañón del Viento',
    );
  });

  it('si el id no existe, redirige a la página no encontrada', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/senderos/volcan');
    expect(TestBed.inject(Router).url).toBe('/no-encontrada');
    expect(harness.routeNativeElement?.textContent).toContain('Este sendero no existe');
  });
});
