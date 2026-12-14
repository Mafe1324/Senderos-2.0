import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Resumen } from './resumen';
import { SENDEROS } from '../../../datos/senderos';
import { REFUGIOS } from '../../../datos/refugios';

describe('Resumen', () => {
  let backend: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Resumen],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    backend = TestBed.inject(HttpTestingController);
  });

  function crear(indice: number) {
    const fixture = TestBed.createComponent(Resumen);
    fixture.componentRef.setInput('sendero', SENDEROS[indice]);
    fixture.detectChanges();
    TestBed.tick();
    return fixture;
  }

  it('muestra «Cargando refugios…» mientras llega la respuesta', () => {
    const fixture = crear(2);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Cargando refugios…');
    backend.expectOne('/datos/refugios.json').flush(REFUGIOS);
  });

  it('muestra la descripción y los refugios del sendero', async () => {
    const fixture = crear(2);
    backend.expectOne('/datos/refugios.json').flush(REFUGIOS);
    await fixture.whenStable();
    const texto = fixture.nativeElement.textContent as string;
    expect(texto).toContain('paredes rojizas');
    expect(texto).toContain('14 km · 980 m de desnivel');
    expect(texto).toContain('Refugio Roca Alta · 12 personas');
  });

  it('avisa si el sendero no tiene refugios', async () => {
    const fixture = crear(3); // mirador-niebla
    backend.expectOne('/datos/refugios.json').flush(REFUGIOS);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Este sendero no tiene refugios.');
  });

  it('si el archivo no existe (404), muestra el error', async () => {
    const fixture = crear(2);
    backend
      .expectOne('/datos/refugios.json')
      .flush('no existe', { status: 404, statusText: 'Not Found' });
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent).toContain(
      'No pudimos cargar los refugios',
    );
  });
});
