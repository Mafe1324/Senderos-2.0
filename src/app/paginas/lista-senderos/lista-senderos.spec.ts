import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ListaSenderos } from './lista-senderos';

describe('ListaSenderos', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaSenderos],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('sin filtro pinta los 4 senderos', async () => {
    const fixture = TestBed.createComponent(ListaSenderos);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('app-tarjeta-sendero').length).toBe(4);
  });

  it('con dificultad alta pinta solo el Cañón del Viento', async () => {
    const fixture = TestBed.createComponent(ListaSenderos);
    fixture.componentRef.setInput('dificultad', 'alta');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('app-tarjeta-sendero').length).toBe(1);
    expect(el.textContent).toContain('Cañón del Viento');
  });

  it('los filtros son enlaces con ?dificultad', async () => {
    const fixture = TestBed.createComponent(ListaSenderos);
    await fixture.whenStable();
    const hrefs = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.filtros a'),
    ).map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual([
      '/senderos',
      '/senderos?dificultad=baja',
      '/senderos?dificultad=media',
      '/senderos?dificultad=alta',
    ]);
  });
});
