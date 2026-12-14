import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Refugios } from './refugios';
import { REFUGIOS } from '../datos/refugios';

describe('Refugios', () => {
  let refugios: Refugios;
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    refugios = TestBed.inject(Refugios);
    backend = TestBed.inject(HttpTestingController);
    TestBed.tick(); // arranca el recurso antes de expectOne
  });

  it('con la lista del servidor filtra por sendero', async () => {
    backend.expectOne('/datos/refugios.json').flush(REFUGIOS);
    await TestBed.inject(ApplicationRef).whenStable();
    expect(refugios.total()).toBe(2);
    expect(refugios.porSendero('canon-viento').map((r) => r.nombre)).toEqual([
      'Refugio Roca Alta',
    ]);
    expect(refugios.porSendero('mirador-niebla')).toEqual([]);
  });

  it('si el servidor falla (500), avisa y la lista queda vacía', async () => {
    backend
      .expectOne('/datos/refugios.json')
      .flush('caído', { status: 500, statusText: 'Server Error' });
    await TestBed.inject(ApplicationRef).whenStable();
    expect(refugios.error()).toBeTruthy();
    expect(refugios.total()).toBe(0);
  });
});
