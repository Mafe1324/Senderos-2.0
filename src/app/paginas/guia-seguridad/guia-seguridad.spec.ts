import { TestBed } from '@angular/core/testing';
import { GuiaSeguridad } from './guia-seguridad';

describe('GuiaSeguridad', () => {
  it('muestra los 3 consejos', async () => {
    await TestBed.configureTestingModule({ imports: [GuiaSeguridad] }).compileComponents();
    const fixture = TestBed.createComponent(GuiaSeguridad);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('li').length).toBe(3);
    expect(el.textContent).toContain('Agua');
    expect(el.textContent).toContain('Clima');
    expect(el.textContent).toContain('Avisa tu ruta');
  });
});
