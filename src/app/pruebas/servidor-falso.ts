import { EnvironmentProviders } from '@angular/core';
import {
  HttpErrorResponse,
  HttpInterceptorFn,
  HttpResponse,
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { SENDEROS } from '../datos/senderos';
import { OPINIONES } from '../datos/opiniones';
import { REFUGIOS } from '../datos/refugios';

// SOLO PARA PRUEBAS: responde como el servidor del club, sin red.
// Las pruebas de páginas lo usan para tener datos sin repetir flush en cada una.
export const RESPUESTAS_FALSAS: Record<string, unknown> = {
  '/datos/senderos.json': SENDEROS,
  '/datos/opiniones/canon-viento.json': OPINIONES,
  '/datos/refugios.json': REFUGIOS,
};

const servidorFalso: HttpInterceptorFn = (req) => {
  const cuerpo = RESPUESTAS_FALSAS[req.url];
  if (cuerpo === undefined) {
    return throwError(
      () => new HttpErrorResponse({ status: 404, statusText: 'Not Found', url: req.url }),
    );
  }
  return of(new HttpResponse({ status: 200, body: structuredClone(cuerpo), url: req.url }));
};

export function proveerServidorFalso(): EnvironmentProviders {
  return provideHttpClient(withInterceptors([servidorFalso]));
}
