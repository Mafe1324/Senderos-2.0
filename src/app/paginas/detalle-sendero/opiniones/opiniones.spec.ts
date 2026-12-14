import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import Opiniones from './opiniones';
import { OPINIONES } from '../../../datos/opiniones';

describe('Opiniones', () => {
  let backend: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Opiniones],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    backend = TestBed.inject(HttpTestingController);
  });

  async function crear(id: string) {
    const fixture = TestBed.createComponent(Opiniones);
    fixture.componentRef.setInput('id', id);
    fixture.detectChanges();
    TestBed.tick();
    return fixture;
  }

  it('muestra «Cargando» mientras llega la respuesta', async () => {
    const fixture = await crear('canon-viento');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Cargando opiniones…');
    backend.expectOne('/datos/opiniones/canon-viento.json').flush(OPINIONES);
  });

  it('lista las opiniones que responde el servidor', async () => {
    const fixture = await crear('canon-viento');
    backend.expectOne('/datos/opiniones/canon-viento.json').flush(OPINIONES);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('li').length).toBe(2);
    expect(el.textContent).toContain('(5★)');
  });

  it('una opinión publicada aparece en la lista de esta visita', async () => {
    const fixture = await crear('canon-viento');
    backend.expectOne('/datos/opiniones/canon-viento.json').flush(OPINIONES);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const escribir = (c: HTMLInputElement | HTMLTextAreaElement, v: string) => {
      c.value = v;
      c.dispatchEvent(new Event('input'));
    };
    const [autor, estrellas] = el.querySelectorAll('app-nueva-opinion input');
    escribir(autor as HTMLInputElement, 'Ana');
    escribir(el.querySelector('textarea')!, 'Muy buena señalización en todo el camino.');
    escribir(estrellas as HTMLInputElement, '4');
    await fixture.whenStable();
    el.querySelector<HTMLButtonElement>('app-nueva-opinion button')?.click();
    await fixture.whenStable();
    expect(el.querySelector('.nuevas')?.textContent).toContain('Ana (4★)');
  });

  it('sin archivo muestra un mensaje amable y «Reintentar» vuelve a pedir', async () => {
    const fixture = await crear('cascada-escondida');
    backend
      .expectOne('/datos/opiniones/cascada-escondida.json')
      .flush('no existe', { status: 404, statusText: 'Not Found' });
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Aún no hay opiniones de este sendero.');

    el.querySelector('button')?.click();
    TestBed.tick();
    backend.expectOne('/datos/opiniones/cascada-escondida.json').flush(OPINIONES);
    await fixture.whenStable();
    expect(el.querySelectorAll('li').length).toBe(2);
  });
});
