import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Sesion } from '../servicios/sesion';

// Guard funcional: decide si se puede entrar a la ruta.
// Ojo: solo cuida la experiencia; la autorización real la decide el servidor.
export const sesionGuard: CanActivateFn = (route, state) => {
  const sesion = inject(Sesion);
  const router = inject(Router);

  if (sesion.activa()) {
    return true;
  }
  // Sin sesión: al login, recordando a dónde iba en ?volver=
  return router.createUrlTree(['/login'], { queryParams: { volver: state.url } });
};
