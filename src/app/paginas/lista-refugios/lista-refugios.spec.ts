import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ListaRefugios } from './lista-refugios';
import { REFUGIOS } from '../../datos/refugios';

describe('ListaRefugios', () => {
  let backend: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaRefugios],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    backend = TestBed.inject(HttpTestingController);
  });

  function crear(agua?: string) {
    const fixture = TestBed.createComponent(ListaRefugios);
    if (agua) fixture.componentRef.setInput('agua', agua);
    fixture.detectChanges();
    TestBed.tick();
    return fixture;
  }

  it('muestra «Cargando refugios…» mientras llega la respuesta', () => {
    const fixture = crear();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Cargando refugios…');
    backend.expectOne('/datos/refugios.json').flush(REFUGIOS);
  });

  it('pinta una tarjeta por refugio', async () => {
    const fixture = crear();
    backend.expectOne('/datos/refugios.json').flush(REFUGIOS);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('app-tarjeta-refugio').length).toBe(2);
  });

  it('con ?agua=si muestra solo los refugios con agua', async () => {
    const fixture = crear('si');
    backend.expectOne('/datos/refugios.json').flush(REFUGIOS);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('app-tarjeta-refugio').length).toBe(1);
    expect(el.textContent).toContain('Refugio Roca Alta');
  });

  it('si el servidor falla, avisa sin romper la página', async () => {
    const fixture = crear();
    backend
      .expectOne('/datos/refugios.json')
      .flush('caído', { status: 500, statusText: 'Server Error' });
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('[role="alert"]')).toBeTruthy();
  });
});
