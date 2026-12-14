import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { cambiosGuard } from './cambios-guard';
import { Planear } from '../paginas/detalle-sendero/planear/planear';

describe('cambiosGuard', () => {
  function ejecutar(tieneCambios: boolean) {
    const componente = { tieneCambios: () => tieneCambios } as Planear;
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
});
