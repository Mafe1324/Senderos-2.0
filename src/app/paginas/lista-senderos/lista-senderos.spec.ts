import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ListaSenderos } from './lista-senderos';
import { Catalogo } from '../../servicios/catalogo';
import { proveerServidorFalso } from '../../pruebas/servidor-falso';

describe('ListaSenderos', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaSenderos],
      providers: [provideRouter([]), proveerServidorFalso()],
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

  it('ordena por nombre de la A a la Z', async () => {
    const fixture = TestBed.createComponent(ListaSenderos);
    fixture.componentRef.setInput('orden', 'nombre');
    await fixture.whenStable();
    const nombres = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('h3'),
    ).map((h) => h.textContent?.trim());
    expect(nombres).toEqual([
      'Cañón del Viento',
      'Cascada Escondida',
      'Laguna del Cóndor',
      'Mirador de la Niebla',
    ]);
  });

  it('ordenar no cambia la lista original del catálogo', async () => {
    const fixture = TestBed.createComponent(ListaSenderos);
    fixture.componentRef.setInput('orden', 'distancia');
    await fixture.whenStable();
    const catalogo = TestBed.inject(Catalogo);
    expect(catalogo.todos()[0].id).toBe('laguna-condor');
  });

  it('los filtros son enlaces con ?dificultad', async () => {
    const fixture = TestBed.createComponent(ListaSenderos);
    await fixture.whenStable();
    const hrefs = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll(
        'nav[aria-label="Filtrar por dificultad"] a',
      ),
    ).map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual([
      '/senderos',
      '/senderos?dificultad=baja',
      '/senderos?dificultad=media',
      '/senderos?dificultad=alta',
    ]);
  });
});
