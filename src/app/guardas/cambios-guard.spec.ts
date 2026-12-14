import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ConCambios, cambiosGuard } from './cambios-guard';

describe('cambiosGuard', () => {
  function ejecutar(tieneCambios: boolean) {
    // Cualquier objeto con tieneCambios() sirve: el guard es genérico.
    const componente: ConCambios = { tieneCambios: () => tieneCambios };
    return TestBed.runInInjectionContext(() =>
      cambiosGuard(
        componente,
        {} as ActivatedRouteSnapshot,
        {} as RouterStateSnapshot,
        {} as RouterStateSnapshot,
      ),
    );
  }

  afterEach(() => vi.restoreAllMocks());

  it('sin cambios deja salir sin preguntar', () => {
    const confirmar = vi.spyOn(window, 'confirm');
    expect(ejecutar(false)).toBe(true);
    expect(confirmar).not.toHaveBeenCalled();
  });

  it('con cambios pregunta, y si la persona dice que no, se queda', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false);
    expect(ejecutar(true)).toBe(false);
  });

  it('con cambios pregunta, y si la persona acepta, sale', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    expect(ejecutar(true)).toBe(true);
  });
});
