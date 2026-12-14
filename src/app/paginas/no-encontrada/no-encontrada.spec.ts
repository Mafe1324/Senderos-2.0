import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { proveerServidorFalso } from '../../pruebas/servidor-falso';

describe('NoEncontrada', () => {
  it('muestra la URL escrita y enlaces al inicio y a la guía', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes), proveerServidorFalso()] });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/xyz');
    const el = harness.routeNativeElement as HTMLElement;
    expect(el.textContent).toContain('Este sendero no existe');
    expect(el.querySelector('code')?.textContent).toBe('/xyz');
    const enlaces = Array.from(el.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(enlaces).toEqual(['/', '/guia']);
  });
});
