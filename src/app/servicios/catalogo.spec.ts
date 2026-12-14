import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Catalogo } from './catalogo';
import { SENDEROS } from '../datos/senderos';

describe('Catalogo', () => {
  let catalogo: Catalogo;
  let backend: HttpTestingController;

  beforeEach(() => {
    // Un servidor de mentira: las pruebas no dependen de la red.
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    catalogo = TestBed.inject(Catalogo);
    backend = TestBed.inject(HttpTestingController);
    TestBed.tick(); // arranca el recurso para que haga su petición
  });

  async function responder(): Promise<void> {
    backend.expectOne('/datos/senderos.json').flush(SENDEROS);
    await TestBed.inject(ApplicationRef).whenStable();
  }

  it('mientras llega la respuesta está cargando', () => {
    expect(catalogo.cargando()).toBe(true);
    expect(catalogo.total()).toBe(0);
  });

  it('con la respuesta del servidor tiene los 4 senderos', async () => {
    await responder();
    expect(catalogo.cargando()).toBe(false);
    expect(catalogo.total()).toBe(4);
  });

  it('filtra por dificultad', async () => {
    await responder();
    const medias = catalogo.porDificultad('media').map((s) => s.id);
    expect(medias).toEqual(['laguna-condor', 'mirador-niebla']);
  });

  it('busca por id y devuelve undefined si no existe', async () => {
    await responder();
    expect(catalogo.buscar('canon-viento')?.nombre).toBe('Cañón del Viento');
    expect(catalogo.buscar('volcan')).toBeUndefined();
  });

  it('si el servidor falla, avisa y la lista queda vacía', async () => {
    backend
      .expectOne('/datos/senderos.json')
      .flush('caído', { status: 500, statusText: 'Server Error' });
    await TestBed.inject(ApplicationRef).whenStable();
    expect(catalogo.error()).toBeTruthy();
    expect(catalogo.total()).toBe(0);
  });
});
