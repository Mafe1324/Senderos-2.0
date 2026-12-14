import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Title } from '@angular/platform-browser';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { SENDEROS } from './datos/senderos';
import { REFUGIOS } from './datos/refugios';
import { Favoritos } from './servicios/favoritos';

// Rutas reales + HTTP de mentira controlado por la prueba (HttpTestingController).
describe('Rutas de Senderos con HTTP falso', () => {
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    backend = TestBed.inject(HttpTestingController);
  });

  // Responde todas las peticiones pendientes de datos conocidos.
  function responder(): void {
    backend.match('/datos/senderos.json').forEach((req) => req.flush(SENDEROS));
    backend.match('/datos/refugios.json').forEach((req) => req.flush(REFUGIOS));
  }

  // Ayudante: navega, responde las peticiones y espera a que todo se pinte.
  async function ir(url: string) {
    const harness = await RouterTestingHarness.create();
    let lista = false;
    const navegacion = harness.navigateByUrl(url).finally(() => (lista = true));
    // Mientras la navegación espera al resolver, responde el JSON cuando aparece la petición.
    while (!lista) {
      await new Promise((r) => setTimeout(r));
      responder();
    }
    await navegacion;
    // Después de navegar, la página pide datos con httpResource: se responden y se espera.
    TestBed.tick();
    responder();
    await TestBed.inject(ApplicationRef).whenStable();
    return harness;
  }

  afterEach(() => backend.verify()); // ninguna petición quedó sin responder

  it('redirige a no-encontrada si el sendero no existe', async () => {
    const harness = await ir('/senderos/volcan-perdido');
    expect(TestBed.inject(Router).url).toBe('/no-encontrada');
    expect(harness.routeNativeElement?.textContent).toContain('no existe');
  });

  it('abre el detalle en la pestaña Resumen con sus refugios', async () => {
    const harness = await ir('/senderos/canon-viento');
    expect(TestBed.inject(Router).url).toBe('/senderos/canon-viento/resumen');
    expect(harness.routeNativeElement?.textContent).toContain('Refugio Roca Alta');
  });

  it('filtra la lista con ?dificultad=media', async () => {
    const harness = await ir('/senderos?dificultad=media');
    expect(harness.routeNativeElement?.querySelectorAll('app-tarjeta-sendero').length).toBe(2);
  });

  it('pone el título de cada ruta', async () => {
    TestBed.inject(Favoritos).alternar('laguna-condor'); // el guard exige un favorito
    await ir('/favoritos');
    expect(TestBed.inject(Title).getTitle()).toBe('Mis favoritos');
  });

  it('Planear se abre como pestaña del detalle', async () => {
    const harness = await ir('/senderos/canon-viento/planear');
    expect(harness.routeNativeElement?.textContent).toContain('Planea tu salida');
  });
});
