import { TestBed } from '@angular/core/testing';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';
import { Sesion } from '../servicios/sesion';
import { proveerServidorFalso } from '../pruebas/servidor-falso';

describe('sesionGuard', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), proveerServidorFalso()],
    });
  });

  it('manda al login si no hay sesión', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin');
    // La barra de /admin se codifica como %2F dentro de la consulta.
    expect(TestBed.inject(Router).url).toBe('/login?volver=%2Fadmin');
  });

  it('deja entrar con sesión activa', async () => {
    TestBed.inject(Sesion).iniciar('Lucía');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin');
    expect(harness.routeNativeElement?.textContent).toContain('Panel de guías');
  });

  it('tras entrar en el login vuelve a donde iba', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin');
    harness.routeNativeElement?.querySelector('button')?.click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/admin');
    expect(harness.routeNativeElement?.textContent).toContain('Panel de guías');
  });
});
