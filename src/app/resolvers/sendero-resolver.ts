import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { Sendero } from '../modelos/sendero';

// Trae el sendero ANTES de pintar el detalle.
export const senderoResolver: ResolveFn<Sendero> = (route) => {
  const http = inject(HttpClient);
  const router = inject(Router);
  const id = route.paramMap.get('id');

  return http.get<Sendero[]>('/datos/senderos.json').pipe(
    map((lista) => {
      const sendero = lista.find((s) => s.id === id);
      // Si no existe, redirige en vez de entregar datos vacíos.
      return sendero ?? new RedirectCommand(router.parseUrl('/no-encontrada'));
    }),
  );
};
